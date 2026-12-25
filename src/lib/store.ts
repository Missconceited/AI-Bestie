import { sql } from "./db";
import { clip, clipMultiline, nid } from "./ids";
import { pickPlan } from "./plans";
import { defaultNote, defaultSchedule, seedState } from "./seed";
import { atlantaDateKey } from "./time";
import {
  ASSIGNEES,
  DELEGATION_STATUSES,
  type BestieState,
  type DelegationStatus,
  type ReelStatus,
  type ScheduleItem,
} from "./types";

type Row = { state: BestieState; updated_at: string | Date };

function asState(value: unknown): BestieState {
  if (typeof value === "string") return JSON.parse(value) as BestieState;
  return value as BestieState;
}

function stamp(state: BestieState): BestieState {
  return { ...state, updatedAt: new Date().toISOString() };
}

function refreshDay(state: BestieState): BestieState {
  const today = atlantaDateKey();
  if (state.scheduleDate === today) return state;
  return stamp({
    ...state,
    scheduleDate: today,
    schedule: defaultSchedule(),
    note: defaultNote(),
  });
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
  const refreshed = refreshDay(existing);
  if (refreshed.scheduleDate !== existing.scheduleDate || refreshed.note !== existing.note) {
    return writeRow(refreshed);
  }
  return existing;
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

export async function addPriority(title: string, detail = "", due = ""): Promise<BestieState> {
  const clean = clip(title, 140);
  if (!clean) throw new Error("Priority title is required");
  return mutate((state) => ({
    ...state,
    priorities: [
      ...state.priorities,
      { id: nid("pri"), title: clean, detail: clip(detail, 200), due: clip(due, 40), done: false },
    ].slice(-30),
  }));
}

export async function togglePriority(id: string): Promise<BestieState> {
  return mutate((state) => ({
    ...state,
    priorities: state.priorities.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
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
