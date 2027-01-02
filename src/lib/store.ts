import { sql } from "./db";
import { clip, clipMultiline, nid } from "./ids";
import { pickPlan } from "./plans";
import { applyFridayBriefing, applyMondayBriefing, applySaturdayBriefing, applySundayBriefing, applyThursdayBriefing, applyTuesdayBriefing, applyWednesdayBriefing, defaultNote, defaultSchedule, seedState, withSeedLists } from "./seed";
import { atlantaDateKey } from "./time";
import {
  ASSIGNEES,
  DELEGATION_STATUSES,
  TASK_PRIORITIES,
  type BestieState,
  type DelegationStatus,
  type ReelStatus,
  type ScheduleItem,
  type TaskPriority,
} from "./types";

type Row = { state: BestieState; updated_at: string | Date };

function asState(value: unknown): BestieState {
  if (typeof value === "string") return JSON.parse(value) as BestieState;
  return value as BestieState;
}

function asPriority(value: unknown): TaskPriority {
  return TASK_PRIORITIES.includes(value as TaskPriority) ? (value as TaskPriority) : "normal";
}

function stamp(state: BestieState): BestieState {
  return { ...state, updatedAt: new Date().toISOString() };
}

function refreshDay(state: BestieState): BestieState {
  const today = atlantaDateKey();
  const rolled =
    state.scheduleDate === today
      ? state
      : {
          ...state,
          scheduleDate: today,
          schedule: defaultSchedule(),
          note: defaultNote(),
        };
  const briefed = applySaturdayBriefing(applyFridayBriefing(applyThursdayBriefing(applyWednesdayBriefing(applyTuesdayBriefing(applyMondayBriefing(applySundayBriefing(rolled)))))));
  if (briefed === state) return state;
  return stamp(briefed);
}

async function readRow(): Promise<BestieState | null> {
  const rows = await sql<Row>("select state, updated_at from bestie_hq where id = $1", [1]);
  if (!rows[0]) return null;
  return asState(rows[0].state);
}

async function writeRow(state: BestieState): Promise<BestieState> {
  const next = stamp(state);
  await sql(
    `insert into bestie_hq (id, state, updated_at)
     values (1, $1::jsonb, now())
     on conflict (id) do update set state = excluded.state, updated_at = now()`,
    [JSON.stringify(next)],
  );
  return next;
}

export async function getState(): Promise<BestieState> {
  const existing = await readRow();
  if (!existing) {
    return writeRow(seedState());
  }
  const hydrated = withSeedLists(existing);
  const refreshed = refreshDay(hydrated);
  const missingLists = !Array.isArray(existing.businessTasks) || !Array.isArray(existing.teamItems);
  if (
    missingLists ||
    refreshed.scheduleDate !== existing.scheduleDate ||
    refreshed.note !== existing.note ||
    refreshed.briefingKey !== existing.briefingKey ||
    refreshed.team !== hydrated.team
  ) {
    return writeRow(refreshed);
  }
  return refreshed;
}

async function mutate(fn: (state: BestieState) => BestieState): Promise<BestieState> {
  const current = await getState();
  return writeRow(fn(current));
}

export async function applyBriefing(body: unknown): Promise<BestieState> {
  const input = (body ?? {}) as Record<string, unknown>;
  return mutate((state) => {
    const next = { ...state };
    if (typeof input.note === "string" && clipMultiline(input.note, 1200)) {
      next.note = clipMultiline(input.note, 1200);
    }
    if (Array.isArray(input.schedule)) {
      next.schedule = input.schedule.slice(0, 16).map((raw, index) => {
        const item = (raw ?? {}) as Record<string, unknown>;
        const time = clip(item.time, 24) || `${index + 8}:00 AM`;
        const start = clip(item.start, 8) || timeToStart(time);
        return {
          id: clip(item.id, 40) || nid("sch"),
          time,
          start,
          title: clip(item.title, 120) || "Untitled block",
          detail: clip(item.detail, 200),
          tag: clip(item.tag, 24) || "HQ",
        } satisfies ScheduleItem;
      });
      next.scheduleDate = atlantaDateKey();
    }
    if (Array.isArray(input.priorities)) {
      next.priorities = input.priorities.slice(0, 20).map((raw) => {
        const item = (raw ?? {}) as Record<string, unknown>;
        return {
          id: clip(item.id, 40) || nid("pri"),
          title: clip(item.title, 140) || "Untitled priority",
          detail: clip(item.detail, 200),
          due: clip(item.due, 40),
          done: Boolean(item.done),
        };
      });
    }
    return next;
  });
}

function timeToStart(time: string): string {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return "9:00";
  let hour = Number(match[1]);
  const minute = match[2];
  const mer = (match[3] || "").toUpperCase();
  if (mer === "PM" && hour < 12) hour += 12;
  if (mer === "AM" && hour === 12) hour = 0;
  return `${hour}:${minute}`;
}

export async function addScheduleItem(time: string, title: string, detail = ""): Promise<BestieState> {
  const clean = clip(title, 120);
  if (!clean) throw new Error("Schedule title is required");
  const clock = clip(time, 24) || "9:00 AM";
  return mutate((state) => ({
    ...state,
    schedule: [
      ...state.schedule,
      {
        id: nid("sch"),
        time: clock,
        start: timeToStart(clock),
        title: clean,
        detail: clip(detail, 200),
        tag: "HQ",
      },
    ].slice(-16),
    scheduleDate: atlantaDateKey(),
  }));
}

export async function deleteScheduleItem(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    schedule: state.schedule.filter((item) => item.id !== id),
  }));
}

export async function addPriority(
  title: string,
  detail = "",
  due = "",
  priority: unknown = "normal",
): Promise<BestieState> {
  const clean = clip(title, 140);
  if (!clean) throw new Error("Priority title is required");
  return mutate((state) => ({
    ...state,
    priorities: [
      ...state.priorities,
      {
        id: nid("pri"),
        title: clean,
        detail: clip(detail, 200),
        due: clip(due, 40),
        done: false,
        priority: asPriority(priority),
      },
    ].slice(-30),
  }));
}

export async function togglePriority(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    priorities: state.priorities.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
  }));
}

export async function deletePriority(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    priorities: state.priorities.filter((item) => item.id !== id),
  }));
}

export async function addDelegation(text: string, assignee: string): Promise<BestieState> {
  const clean = clip(text, 280);
  if (!clean) throw new Error("Tell Lior what you need");
  const who = ASSIGNEES.includes(assignee as (typeof ASSIGNEES)[number]) ? assignee : "Lior";
  const plan = pickPlan(clean, who);
  return mutate((state) => ({
    ...state,
    delegations: [
      {
        id: nid("del"),
        text: clean,
        assignee: who,
        status: "queued" as const,
        createdAt: new Date().toISOString(),
        planTitle: plan.title,
        planIntro: plan.intro,
        planSteps: plan.steps,
        planFoot: plan.foot,
      },
      ...state.delegations,
    ].slice(0, 40),
  }));
}

export async function setDelegationStatus(id: string, status: DelegationStatus): Promise<BestieState> {
  if (!DELEGATION_STATUSES.includes(status)) throw new Error("Unknown status");
  return mutate((state) => ({
    ...state,
    delegations: state.delegations.map((item) => (item.id === id ? { ...item, status } : item)),
  }));
}

export async function cycleDelegation(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    delegations: state.delegations.map((item) => {
      if (item.id !== id) return item;
      const next = DELEGATION_STATUSES[(DELEGATION_STATUSES.indexOf(item.status) + 1) % DELEGATION_STATUSES.length];
      return { ...item, status: next };
    }),
  }));
}

export async function addReel(title: string, hook: string, day: string): Promise<BestieState> {
  const clean = clip(title, 120);
  if (!clean) throw new Error("Reel title is required");
  return mutate((state) => ({
    ...state,
    reels: [
      ...state.reels,
      {
        id: nid("reel"),
        day: clip(day, 20) || "This week",
        title: clean,
        hook: clip(hook, 180),
        status: 0 as ReelStatus,
      },
    ].slice(-20),
  }));
}

export async function updateReel(id: string, title: string, hook: string): Promise<BestieState> {
  const clean = clip(title, 120);
  if (!clean) throw new Error("Reel title is required");
  return mutate((state) => ({
    ...state,
    reels: state.reels.map((item) =>
      item.id === id ? { ...item, title: clean, hook: clip(hook, 180) } : item,
    ),
  }));
}

export async function deleteReel(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    reels: state.reels.filter((item) => item.id !== id),
  }));
}

export async function cycleReel(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    reels: state.reels.map((item) =>
      item.id === id ? { ...item, status: ((item.status + 1) % 4) as ReelStatus } : item,
    ),
  }));
}

export async function addHook(text: string): Promise<BestieState> {
  const clean = clip(text, 180);
  if (!clean) throw new Error("Hook text is required");
  return mutate((state) => ({
    ...state,
    hooks: [...state.hooks, { id: nid("hook"), text: clean }].slice(-20),
  }));
}

export async function toggleFilm(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    film: state.film.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
  }));
}

export async function addFilm(text: string): Promise<BestieState> {
  const clean = clip(text, 180);
  if (!clean) throw new Error("Checklist item is required");
  return mutate((state) => ({
    ...state,
    film: [...state.film, { id: nid("film"), text: clean, done: false }].slice(-30),
  }));
}

export async function deleteFilm(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    film: state.film.filter((item) => item.id !== id),
  }));
}

export async function updateBusinessNote(id: string, note: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    businesses: state.businesses.map((item) => (item.id === id ? { ...item, note: clipMultiline(note, 400) } : item)),
  }));
}

export async function toggleTeam(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    team: state.team.map((item) => (item.id === id ? { ...item, active: !item.active } : item)),
  }));
}

export async function addBusinessTask(
  businessId: string,
  title: string,
  due = "",
  priority: unknown = "normal",
): Promise<BestieState> {
  const clean = clip(title, 140);
  if (!clean) throw new Error("Task title is required");
  return mutate((state) => {
    if (!state.businesses.some((item) => item.id === businessId)) {
      throw new Error("Unknown business");
    }
    return {
      ...state,
      businessTasks: [
        {
          id: nid("btask"),
          businessId,
          title: clean,
          due: clip(due, 40),
          priority: asPriority(priority),
          done: false,
          createdAt: new Date().toISOString(),
        },
        ...state.businessTasks,
      ].slice(0, 80),
    };
  });
}

export async function toggleBusinessTask(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    businessTasks: state.businessTasks.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
  }));
}

export async function deleteBusinessTask(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    businessTasks: state.businessTasks.filter((item) => item.id !== id),
  }));
}

export async function addTeamItem(memberId: string, text: string): Promise<BestieState> {
  const clean = clip(text, 140);
  if (!clean) throw new Error("Duty is required");
  return mutate((state) => {
    if (!state.team.some((item) => item.id === memberId)) {
      throw new Error("Unknown Bestie");
    }
    return {
      ...state,
      teamItems: [...state.teamItems, { id: nid("titem"), memberId, text: clean, done: false }].slice(-80),
    };
  });
}

export async function toggleTeamItem(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    teamItems: state.teamItems.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
  }));
}

export async function deleteTeamItem(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    teamItems: state.teamItems.filter((item) => item.id !== id),
  }));
}
