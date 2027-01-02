"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ASSIGNEES,
  REEL_STATUSES,
  TASK_PRIORITIES,
  type BestieState,
  type Business,
  type Reel,
  type ScheduleItem,
  type TaskPriority,
  type TeamMember,
  type ViewId,
} from "@/lib/types";
import {
  atlantaMinutes,
  formatAtlantaClock,
  formatAtlantaDate,
  greetingWord,
} from "@/lib/time";
import { copyText } from "@/lib/clipboard";
import {
  allOpenLiorPrompt,
  businessTaskPrompt,
  delegationPrompt,
  priorityPrompt,
  schedulePrompt,
} from "@/lib/liorPrompt";

const VIEWS: { id: ViewId; label: string; short: string }[] = [
  { id: "today", label: "Today", short: "Today" },
  { id: "lior", label: "Hand It To Lior", short: "Lior" },
  { id: "content", label: "Content & Reels", short: "Content" },
  { id: "businesses", label: "My Businesses", short: "Business" },
  { id: "team", label: "Bestie Team", short: "Team" },
];

const QUICK = [
  "Prep Monday Morning Prayer",
  "Outline Tuesday Bible Study",
  "Ready Wednesday Elevate Her",
  "Koil class notes for Monday",
  "Plan next week's reels",
];

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  high: "High",
  normal: "Normal",
  low: "Low",
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L19 7" />
    </svg>
  );
}

function CopyForLiorButton({
  id,
  text,
  copiedId,
  onCopied,
  wide = false,
  label = "Copy for Lior",
}: {
  id: string;
  text: string;
  copiedId: string;
  onCopied: (id: string, ok: boolean) => void;
  wide?: boolean;
  label?: string;
}) {
  const copied = copiedId === id;
  return (
    <button
      type="button"
      className={`copy-lior${copied ? " copied" : ""}${wide ? " wide" : ""}`}
      onClick={async (event) => {
        event.preventDefault();
        event.stopPropagation();
        const ok = await copyText(text);
        onCopied(id, ok);
      }}
    >
      {copied ? (
        <>
          <CheckIcon />
          Copied!
        </>
      ) : (
        label
      )}
    </button>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function RoomIcon({ id }: { id: ViewId }) {
  if (id === "today") {
    return (
      <Svg>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </Svg>
    );
  }
  if (id === "lior") {
    return (
      <Svg>
        <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
      </Svg>
    );
  }
  if (id === "content") {
    return (
      <Svg>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M10 9l5 3-5 3V9z" />
      </Svg>
    );
  }
  if (id === "businesses") {
    return (
      <Svg>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </Svg>
    );
  }
  return (
    <Svg>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.2c2.9.3 5 2.7 5 5.8" />
    </Svg>
  );
}

async function api(path: string, init?: RequestInit) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(path, {
      ...init,
      credentials: "same-origin",
      headers: { "content-type": "application/json", ...(init?.headers || {}) },
      cache: "no-store",
      signal: controller.signal,
    });
    const text = await res.text();
    let body: { error?: string } = {};
    try {
      body = text ? (JSON.parse(text) as { error?: string }) : {};
    } catch {
      throw new Error(res.status === 401 || text.includes("sign-in") ? "Please sign in again to save changes." : "Bestie HQ got an unexpected response. Refresh and try again.");
    }
    if (!res.ok) {
      throw new Error(body.error === "unauthorized" ? "Please sign in again to save changes." : body.error || "Request failed");
    }
    return body;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("Save timed out. Check your connection and try again.");
    }
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}

function Sheet({
  title,
  eyebrow,
  onClose,
  children,
}: {
  title: string;
  eyebrow: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet-handle" />
        <div className="sheet-head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2 id="sheet-title">{title}</h2>
          </div>
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function BestieApp() {
  const [state, setState] = useState<BestieState | null>(null);
  const [view, setView] = useState<ViewId>("today");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [clock, setClock] = useState("");
  const [priorityDraft, setPriorityDraft] = useState("");
  const [priorityDue, setPriorityDue] = useState("");
  const [priorityLevel, setPriorityLevel] = useState<TaskPriority>("normal");
  const [taskDraft, setTaskDraft] = useState("");
  const [assignee, setAssignee] = useState("Lior");
  const [reelTitle, setReelTitle] = useState("");
  const [reelHook, setReelHook] = useState("");
  const [hookDraft, setHookDraft] = useState("");
  const [filmDraft, setFilmDraft] = useState("");
  const [showInstall, setShowInstall] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [openBizId, setOpenBizId] = useState<string | null>(null);
  const [openMemberId, setOpenMemberId] = useState<string | null>(null);
  const [openEvent, setOpenEvent] = useState<ScheduleItem | null>(null);
  const [openReel, setOpenReel] = useState<Reel | null>(null);
  const [scheduleTime, setScheduleTime] = useState("");
  const [scheduleTitle, setScheduleTitle] = useState("");
  const [reelEditTitle, setReelEditTitle] = useState("");
  const [reelEditHook, setReelEditHook] = useState("");
  const [copiedId, setCopiedId] = useState("");
  const copyTimer = useRef<number | null>(null);
  const [bizTaskTitle, setBizTaskTitle] = useState("");
  const [bizTaskDue, setBizTaskDue] = useState("");
  const [bizTaskPriority, setBizTaskPriority] = useState<TaskPriority>("normal");
  const [bizNote, setBizNote] = useState("");
  const [teamDraft, setTeamDraft] = useState("");

  const sheetOpen = Boolean(openBizId || openMemberId || openEvent || openReel);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  useEffect(() => {
    if (!sheetOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenBizId(null);
        setOpenMemberId(null);
        setOpenEvent(null);
        setOpenReel(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const toastTimer = useRef<number | null>(null);
  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  }, []);

  const load = useCallback(async () => {
    const next = (await api("/api/state")) as BestieState;
    setState(next);
    setError("");
    setSaveError("");
  }, []);

  useEffect(() => {
    load().catch((err: Error) => setError(err.message || "Could not open Bestie HQ"));
    const poll = window.setInterval(() => {
      load().catch(() => undefined);
    }, 5000);
    const tick = () => setClock(formatAtlantaClock());
    tick();
    const clockId = window.setInterval(tick, 15000);
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (window.navigator as Navigator & { standalone?: boolean }).standalone;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    document.documentElement.removeAttribute("data-theme");
    window.localStorage.removeItem("bestieHQPalette");
    const dismissed = window.localStorage.getItem("bhq-install-dismissed") === "1";
    setShowInstall(Boolean(ios && !standalone && !dismissed));
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").then((registration) => {
        registration.update().catch(() => undefined);
      }).catch(() => undefined);
    }
    return () => {
      window.clearInterval(poll);
      window.clearInterval(clockId);
    };
  }, [load]);

  const waiting = state?.priorities.filter((item) => !item.done).length ?? 0;
  const openQueue = state?.delegations.filter((item) => item.status !== "done").length ?? 0;
  const activeTeam = state?.team.filter((item) => item.active).length ?? 0;
  const nextIndex = useMemo(() => {
    if (!state) return 0;
    const mins = atlantaMinutes();
    const found = state.schedule.findIndex((item) => {
      const [h, m] = item.start.split(":").map(Number);
      return h * 60 + m >= mins - 30;
    });
    return found === -1 ? 0 : found;
  }, [state, clock]);

  const openBiz = state?.businesses.find((item) => item.id === openBizId) ?? null;
  const openMember = state?.team.find((item) => item.id === openMemberId) ?? null;
  const bizTasks = (state?.businessTasks ?? []).filter((item) => item.businessId === openBizId);
  const memberItems = (state?.teamItems ?? []).filter((item) => item.memberId === openMemberId);

  useEffect(() => {
    if (openBiz) setBizNote(openBiz.note);
  }, [openBiz?.id, openBiz?.note]);

  async function mutate(path: string, body: unknown, ok?: string) {
    try {
      const next = (await api(path, { method: "POST", body: JSON.stringify(body) })) as BestieState;
      setState(next);
      setSaveError("");
      if (ok) showToast(ok);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not save";
      setSaveError(message);
      showToast(message);
      return false;
    }
  }

  function markCopied(id: string, ok: boolean) {
    if (!ok) {
      showToast("Could not copy. Try again.");
      return;
    }
    setCopiedId(id);
    showToast("Copied for Lior");
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopiedId(""), 2000);
  }

  function closeSheets() {
    setOpenBizId(null);
    setOpenMemberId(null);
    setOpenEvent(null);
    setOpenReel(null);
  }

  function openBusiness(biz: Business) {
    setOpenBizId(biz.id);
    setBizTaskTitle("");
    setBizTaskDue("");
    setBizTaskPriority("normal");
    setBizNote(biz.note);
  }

  function openTeamMember(member: TeamMember) {
    setOpenMemberId(member.id);
    setTeamDraft("");
  }

  if (error && !state) {
    return (
      <div className="error-screen">
        <div>
          <h1>Bestie HQ</h1>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="loading">
        <div>
          <h1>Bestie HQ</h1>
          <p>Opening your command center…</p>
        </div>
      </div>
    );
  }

  const lead = state.team.find((member) => member.lead) ?? state.team[0];
  const specialists = state.team.filter((member) => !member.lead);
  const posted = state.reels.filter((reel) => reel.status === 3).length;
  const reelProgress = state.reels.length
    ? state.reels.reduce((sum, reel) => sum + reel.status, 0) / (state.reels.length * 3)
    : 0;
  const filmDone = state.film.filter((item) => item.done).length;
  const approved = state.priorities.filter((item) => item.done).length;
  const businessTasks = state.businessTasks ?? [];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="monogram">BHQ</div>
          <div>
            <div className="brand-name">Bestie HQ</div>
            <div className="brand-sub">CEO COMMAND CENTER</div>
          </div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="nav" aria-label="Main">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              className={`nav-btn${view === item.id ? " active" : ""}`}
              onClick={() => setView(item.id)}
            >
              <RoomIcon id={item.id} />
              {item.label}
              {item.id === "today" && waiting > 0 && <span className="count">{waiting}</span>}
              {item.id === "lior" && openQueue > 0 && <span className="count">{openQueue}</span>}
              {item.id === "team" && <span className="count">{activeTeam}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="team-mini">
            <div className="team-mini-top">
              <span>Your AI team</span>
              <span className="live"><i />ON DUTY</span>
            </div>
            <div className="avatars">
              <span>L</span><span>A</span><span>E</span><span>K</span><span>Z</span>
            </div>
            <p>Lior, your Lead Bestie, plus a specialist for every house you run.</p>
          </div>
          <button className="cta" onClick={() => setView("lior")}>
            <RoomIcon id="lior" />
            Hand It To Lior
          </button>
          <div className="owner">
            <div className="av">S</div>
            <div>
              <b>Dr. Shaunell Lior</b>
              <small>Atlanta · Founder & CEO</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">Bestie HQ &nbsp;/&nbsp; <b>{VIEWS.find((item) => item.id === view)?.label}</b></div>
          <div className="topbar-right">
            <span className="chip"><span className="dot" /> <span className="chip-full">Synced across devices</span><span className="chip-short">Synced</span></span>
            <span className="chip">{clock || "--:--"}</span>
          </div>
        </div>

        {saveError && (
          <div className="save-error" role="alert">
            <b>Could not save.</b> {saveError}
            <button type="button" className="install-x" aria-label="Dismiss save error" onClick={() => setSaveError("")}>×</button>
          </div>
        )}

        {showInstall && (
          <div className="install">
            <div>
              <b>Add Bestie HQ to your Home Screen.</b> On iPhone, tap Share, then Add to Home Screen. It opens like an app, with the plum and gold BHQ icon.
            </div>
            <button
              type="button"
              className="install-x"
              aria-label="Dismiss Home Screen tip"
              onClick={() => {
                window.localStorage.setItem("bhq-install-dismissed", "1");
                setShowInstall(false);
              }}
            >
              ×
            </button>
          </div>
        )}

        <section className={`view${view === "today" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">{formatAtlantaDate()}</div>
              <h1>{greetingWord()}, <em>CEO.</em></h1>
              <p className="verse">“Commit your work to the Lord, and your plans will be established.”<span>Proverbs 16:3</span></p>
            </div>
          </div>

          <div className="note">
            <div>
              <div className="note-from"><span className="av">L</span> Note from Lior</div>
              <p className="body">{state.note}</p>
            </div>
            <div className="note-stats">
              <div className="note-stat"><b>{state.noteStats.handled}</b><small>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? "orders" : state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "kits sold" : state.kitSales ? "Starter Kit orders" : "tasks handled"}</small></div>
              <div className="note-stat"><b>{state.noteStats.givenBack}</b><small>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" || state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "in orders" : state.kitSales ? "kits since Christmas" : "given back"}</small></div>
            </div>
          </div>

          <div className="stats">
            <div className="stat"><div className="ico"><Svg><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Svg></div><div><b>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? state.schedule.filter((item) => item.tag !== "Content").length : state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? state.schedule.length : state.kitSales?.amount ?? state.schedule.length}</b><small>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? (state.schedule.filter((item) => item.tag !== "Content").length === 1 ? "calendar event" : "calendar events") : state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "events today" : state.kitSales ? `${state.kitSales.count} Starter Kits sold` : "events today"}</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M9 11l3 3 7-7" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></Svg></div><div><b>{waiting}</b><small>waiting on you</small></div></div>
            <div className="stat"><div className="ico"><Svg><path d="M4 12l5 5L20 6" /></Svg></div><div><b>{state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? "$282" : state.briefingKey === "2026-12-31" ? "$195" : state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "$108" : state.handled.filter((item) => item.status === "done").length}</b><small>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? "Stan Store orders" : state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "Starter Kit orders" : "done by your Besties"}</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M10 9l5 3-5 3V9z" /></Svg></div><div><b>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" || state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? 2 : state.reels.filter((reel) => reel.status < 3).length}</b><small>{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" || state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" ? "post times today" : "reels still in motion"}</small></div></div>
          </div>

          <div className="grid-today">
            <div className="card">
              <div className="card-head"><h2>Today’s Schedule</h2><span className="meta">{state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? `${state.schedule.filter((item) => item.tag !== "Content").length} Google Calendar event${state.schedule.filter((item) => item.tag !== "Content").length === 1 ? "" : "s"} · posts at 10 AM and 7 PM` : `${state.schedule.length} events · Atlanta time`}</span></div>
              <ul className="timeline">
                {state.schedule.map((item, index) => (
                  <li key={item.id} className={index === nextIndex ? "next" : ""}>
                    <div className="time">{item.time}</div>
                    <div className="rail"><i /></div>
                    <div className="event-stack">
                      <button type="button" className="event event-btn" onClick={() => setOpenEvent(item)}>
                        <div><b>{item.title}</b><small>{item.detail}</small></div>
                        <span className={`tag${index === nextIndex ? " dark" : ""}`}>{index === nextIndex ? "Next up" : item.tag}</span>
                      </button>
                      <CopyForLiorButton
                        id={`sch-row-${item.id}`}
                        text={schedulePrompt(item)}
                        copiedId={copiedId}
                        onCopied={markCopied}
                        wide
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <form
                className="stack-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!scheduleTitle.trim()) return;
                  mutate(
                    "/api/briefing",
                    { action: "add-schedule", time: scheduleTime || "9:00 AM", title: scheduleTitle, detail: "Added by you" },
                    "Schedule item added",
                  ).then((ok) => {
                    if (!ok) return;
                    setScheduleTime("");
                    setScheduleTitle("");
                  });
                }}
              >
                <div className="form-row">
                  <input value={scheduleTime} onChange={(event) => setScheduleTime(event.target.value)} placeholder="Time, like 3:00 PM" aria-label="Schedule time" />
                  <input value={scheduleTitle} onChange={(event) => setScheduleTitle(event.target.value)} placeholder="Add a schedule item" aria-label="Add a schedule item" />
                </div>
                <button className="solid-btn" type="submit">Add to schedule</button>
              </form>
            </div>

            <div className="stack">
              <div className="card">
                <div className="card-head"><h2>Top Priorities</h2><span className="meta">{approved} of {state.priorities.length} done</span></div>
                <ul className="todo">
                  {state.priorities.map((item) => (
                    <li key={item.id} className={item.done ? "done" : ""}>
                      <button
                        type="button"
                        className="todo-main"
                        role="checkbox"
                        aria-checked={item.done}
                        onClick={() => mutate("/api/priorities", { id: item.id })}
                      >
                        <span className="check"><CheckIcon /></span>
                        <span className="txt">
                          <b>{item.title}</b>
                          <small>
                            {item.detail}
                            {item.due ? <> · <span className="prio">{item.due}</span></> : null}
                            {item.priority && item.priority !== "normal" ? <> · <span className={`prio ${item.priority}`}>{PRIORITY_LABEL[item.priority]}</span></> : null}
                          </small>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Delete ${item.title}`}
                        onClick={() => mutate("/api/priorities", { action: "delete", id: item.id }, "Priority removed")}
                      >
                        ×
                      </button>
                      <CopyForLiorButton
                        id={`pri-${item.id}`}
                        text={priorityPrompt(item)}
                        copiedId={copiedId}
                        onCopied={markCopied}
                        wide
                      />
                    </li>
                  ))}
                </ul>
                <div className="progress"><i style={{ width: `${state.priorities.length ? (approved / state.priorities.length) * 100 : 0}%` }} /></div>
                <form
                  className="stack-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!priorityDraft.trim()) return;
                    mutate(
                      "/api/priorities",
                      { title: priorityDraft, detail: "Added by you", due: priorityDue || "Today", priority: priorityLevel },
                      "Priority added",
                    ).then((ok) => {
                      if (!ok) return;
                      setPriorityDraft("");
                      setPriorityDue("");
                      setPriorityLevel("normal");
                    });
                  }}
                >
                  <input value={priorityDraft} onChange={(event) => setPriorityDraft(event.target.value)} placeholder="Add a priority" aria-label="Add a priority" />
                  <div className="form-row">
                    <input value={priorityDue} onChange={(event) => setPriorityDue(event.target.value)} placeholder="Due date (optional)" aria-label="Priority due date" />
                    <select className="field" value={priorityLevel} onChange={(event) => setPriorityLevel(event.target.value as TaskPriority)} aria-label="Priority level">
                      {TASK_PRIORITIES.map((level) => <option key={level} value={level}>{PRIORITY_LABEL[level]}</option>)}
                    </select>
                  </div>
                  <button className="solid-btn" type="submit">Add priority</button>
                </form>
              </div>

              <div className="card">
                <div className="card-head"><h2>{state.briefingKey === "2026-12-27" || state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" || state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? "Yesterday’s Wins" : "Handled by Your Besties"}</h2><span className="meta">{state.briefingKey === "2027-01-02" ? "Friday, January 1" : state.briefingKey === "2027-01-01" ? "Thursday, December 31" : state.briefingKey === "2026-12-31" ? "Wednesday, December 30" : state.briefingKey === "2026-12-30" ? "Tuesday, December 29" : state.briefingKey === "2026-12-29" ? "Monday, December 28" : state.briefingKey === "2026-12-28" ? "Sunday, December 27" : state.briefingKey === "2026-12-27" ? "Saturday · since Christmas" : "Atlanta · today"}</span></div>
                <ul className="handled">
                  {state.handled.map((item) => (
                    <li key={item.id}>
                      <span className="b-av">{item.initial}</span>
                      <span className="txt"><b>{item.title}</b><small>{item.detail}</small></span>
                      <span className={`badge ${item.status === "working" ? "work" : "done"}`}>{item.status === "done" ? "Done" : item.status === "calendar" ? "Calendar" : item.status === "checked" ? "Checked" : "Working"}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {(state.carryover?.length || state.kitSales) && (
                <div className="card">
                  <div className="card-head"><h2>Carryover / Heads up</h2><span className="meta">{state.briefingKey === "2026-12-28" || state.briefingKey === "2026-12-29" || state.briefingKey === "2026-12-30" || state.briefingKey === "2026-12-31" || state.briefingKey === "2027-01-01" || state.briefingKey === "2027-01-02" ? "This morning" : "Needs a new contact"}</span></div>
                  {state.kitSales && state.briefingKey !== "2026-12-28" && state.briefingKey !== "2026-12-29" && state.briefingKey !== "2026-12-30" && state.briefingKey !== "2026-12-31" && state.briefingKey !== "2027-01-01" && state.briefingKey !== "2027-01-02" && <p className="kit-buyers">Starter Kit buyers since Christmas Day: {state.kitSales.buyers}.</p>}
                  <ul className="carryover">
                    {(state.carryover ?? []).map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className={`view${view === "lior" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">Delegate in one line</div>
              <h1 className="page-title">Hand It To <em>Lior</em></h1>
              <p className="verse">Tell Lior what you need, pick the Bestie or business, and watch the live queue.</p>
            </div>
            <CopyForLiorButton
              id="copy-all-lior"
              text={allOpenLiorPrompt(state.delegations) || "Hey Lior — there are no open tasks right now."}
              copiedId={copiedId}
              onCopied={markCopied}
              label="Copy All for Lior"
            />
          </div>
          <div className="grid-content">
            <div className="card composer-card">
              <div className="card-head"><h2>New request</h2><span className="meta">Lior routes it</span></div>
              <div className="quick">
                {QUICK.map((item) => (
                  <button key={item} type="button" onClick={() => setTaskDraft(item)}>{item}</button>
                ))}
              </div>
              <form
                className="composer"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!taskDraft.trim()) return;
                  mutate("/api/delegations", { text: taskDraft, assignee }, "Saved to Lior’s queue").then((ok) => {
                    if (ok) setTaskDraft("");
                  });
                }}
              >
                <textarea value={taskDraft} onChange={(event) => setTaskDraft(event.target.value)} placeholder="Write the task, like “Draft Monday’s prayer post”" aria-label="Task for Lior" />
                <div className="composer-row">
                  <select className="field" value={assignee} onChange={(event) => setAssignee(event.target.value)} aria-label="Assign to">
                    {ASSIGNEES.map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                  <button className="solid-btn" type="submit">Hand it off</button>
                </div>
              </form>
            </div>
            <div className="card">
              <div className="card-head"><h2>Live queue</h2><span className="meta">{openQueue} open</span></div>
              {state.delegations.length === 0 ? (
                <div className="empty"><div className="big">What are we handing off today, CEO?</div>Pick a quick delegation or type your own.</div>
              ) : (
                <ul className="queue">
                  {state.delegations.map((item) => (
                    <li key={item.id}>
                      <div className="q-top">
                        <div>
                          <b>{item.text}</b>
                          <small>{item.assignee} · {item.planTitle}</small>
                        </div>
                        <button
                          className="status"
                          data-s={item.status === "done" ? "3" : item.status === "working" ? "1" : "0"}
                          onClick={() => mutate("/api/delegations", { id: item.id })}
                        >
                          {item.status}
                        </button>
                      </div>
                      <CopyForLiorButton
                        id={`del-${item.id}`}
                        text={delegationPrompt(item)}
                        copiedId={copiedId}
                        onCopied={markCopied}
                        wide
                      />
                      <p className="plan-foot">{item.planIntro}</p>
                      <ul className="plan">
                        {item.planSteps.map((step) => (
                          <li key={`${item.id}-${step.name}-${step.step}`}>
                            <span className="who">{step.who}</span>
                            <span><b>{step.name}</b><small>{step.step}</small></span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className={`view${view === "content" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">This week on Instagram & TikTok</div>
              <h1 className="page-title">Content <em>& Reels</em></h1>
              <p className="verse">Tap a status pill to move a reel forward. Tap the reel to edit or delete it.</p>
            </div>
          </div>
          <div className="grid-content">
            <div className="card">
              <div className="card-head wrap">
                <h2>This Week’s Reel Ideas</h2>
                <div className="legend">
                  {REEL_STATUSES.map((label, index) => (
                    <span key={label} className="status" data-s={index} style={{ pointerEvents: "none" }}>{label}</span>
                  ))}
                </div>
              </div>
              <ul className="reels">
                {state.reels.map((reel, index) => (
                  <li key={reel.id}>
                    <div className="reel">
                      <div className="num">{index + 1}</div>
                      <button
                        type="button"
                        className="reel-open"
                        onClick={() => {
                          setOpenReel(reel);
                          setReelEditTitle(reel.title);
                          setReelEditHook(reel.hook);
                        }}
                      >
                        <b className="title">{reel.title}</b>
                        <span className="hook">“{reel.hook}”</span>
                        <span className="day">{reel.day}</span>
                      </button>
                      <button type="button" className="status" data-s={reel.status} onClick={() => mutate("/api/content", { id: reel.id }, `Moved to ${REEL_STATUSES[(reel.status + 1) % 4]}`)}>
                        {REEL_STATUSES[reel.status]}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="progress green" style={{ marginTop: 18 }}><i style={{ width: `${reelProgress * 100}%` }} /></div>
              <div className="goal-row" style={{ marginTop: 8, marginBottom: 0 }}><span>{posted} of {state.reels.length} posted</span><span>Goal: 5 reels a week</span></div>
              <form
                className="composer"
                style={{ marginTop: 16 }}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!reelTitle.trim()) return;
                  mutate("/api/content", { title: reelTitle, hook: reelHook, day: "This week" }, "Reel added").then((ok) => {
                    if (!ok) return;
                    setReelTitle("");
                    setReelHook("");
                  });
                }}
              >
                <input className="field" value={reelTitle} onChange={(event) => setReelTitle(event.target.value)} placeholder="New reel title" aria-label="New reel title" />
                <input className="field" value={reelHook} onChange={(event) => setReelHook(event.target.value)} placeholder="Hook" aria-label="Reel hook" />
                <button className="solid-btn" type="submit">Add reel</button>
              </form>
            </div>
            <div className="stack">
              <div className="card">
                <div className="card-head"><h2>Hook Bank</h2><span className="meta">Ready for filming</span></div>
                <ol className="hooks">
                  {state.hooks.map((hook) => <li key={hook.id}>{hook.text}</li>)}
                </ol>
                <form
                  className="quick-add"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!hookDraft.trim()) return;
                    mutate("/api/content", { kind: "hook", text: hookDraft }, "Hook added");
                    setHookDraft("");
                  }}
                >
                  <input value={hookDraft} onChange={(event) => setHookDraft(event.target.value)} placeholder="Add a hook" aria-label="Add a hook" />
                  <button type="submit">Add</button>
                </form>
              </div>
              <div className="card">
                <div className="card-head"><h2>Filming Checklist</h2><span className="meta">{filmDone} of {state.film.length} done</span></div>
                <ul className="film">
                  {state.film.map((item) => (
                    <li key={item.id} className={item.done ? "done" : ""}>
                      <button
                        type="button"
                        className="todo-main"
                        role="checkbox"
                        aria-checked={item.done}
                        onClick={() => mutate("/api/film", { id: item.id })}
                      >
                        <span className="check"><CheckIcon /></span>
                        <span className="t">{item.text}</span>
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Delete ${item.text}`}
                        onClick={() => mutate("/api/film", { action: "delete", id: item.id }, "Checklist item removed")}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
                <form
                  className="quick-add"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!filmDraft.trim()) return;
                    mutate("/api/film", { action: "add", text: filmDraft }, "Checklist item added").then((ok) => {
                      if (ok) setFilmDraft("");
                    });
                  }}
                >
                  <input value={filmDraft} onChange={(event) => setFilmDraft(event.target.value)} placeholder="Add a filming step" aria-label="Add a filming step" />
                  <button type="submit">Add</button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className={`view${view === "businesses" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">Every house, fully covered</div>
              <h1 className="page-title">My <em>Businesses</em></h1>
              <p className="verse">Tap a house to open its tasks, add work, and check things off.</p>
            </div>
          </div>
          <div className="summary">
            <div className="stat"><div className="ico"><Svg><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></Svg></div><div><b>6</b><small>ventures & programs</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M4 19V5M4 19h16" /><path d="M8 15l4-5 3 3 5-7" /></Svg></div><div><b>74%</b><small>avg. quarterly goal</small></div></div>
            <div className="stat"><div className="ico"><Svg><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /></Svg></div><div><b>1,240</b><small>community members</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3z" /></Svg></div><div><b>2</b><small>launches this quarter</small></div></div>
          </div>
          <div className="biz-grid">
            {state.businesses.map((biz) => {
              const tasks = businessTasks.filter((item) => item.businessId === biz.id);
              const openCount = tasks.filter((item) => !item.done).length;
              return (
                <button key={biz.id} type="button" className="card biz biz-tap" onClick={() => openBusiness(biz)}>
                  <div className="biz-top">
                    <div className="biz-id">
                      <div className="biz-logo">{biz.logo}</div>
                      <div><h3>{biz.name}</h3><div className="kind">{biz.kind}</div></div>
                    </div>
                    <span className={`pill ${biz.pill}`}>{biz.pillLabel}</span>
                  </div>
                  <div className="biz-metrics">
                    <div><b>{biz.metricA}</b><small>{biz.metricALabel}</small></div>
                    <div><b>{biz.metricB}</b><small>{biz.metricBLabel}</small></div>
                  </div>
                  <div>
                    <div className="goal-row"><span>Quarterly goal</span><b>{biz.goal}%</b></div>
                    <div className="progress"><i style={{ width: `${biz.goal}%` }} /></div>
                  </div>
                  <div className="biz-next"><b>Next</b>{biz.next}</div>
                  <div className="biz-open">
                    <span>{openCount} open task{openCount === 1 ? "" : "s"} · Tap to open tasks</span>
                    <ChevronIcon />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className={`view${view === "team" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">One assistant per job</div>
              <h1 className="page-title">Bestie <em>Team</em></h1>
              <p className="verse">Tap a Bestie to open her duties, add work, and check items off. Use the switch to pause or wake her.</p>
            </div>
          </div>
          {lead && (
            <div className="lead-card lead-tap">
              <button type="button" className="lead-open" onClick={() => openTeamMember(lead)}>
                <div className="lead-av">{lead.initial}</div>
                <div>
                  <div className="role">{lead.role}</div>
                  <h2>{lead.name}</h2>
                  <p>Runs the morning briefing, hands every task to the right specialist, and brings back only what needs your yes. She reports to you, and nobody else.</p>
                  <div className="biz-open light">
                    <span>Tap to open duties</span>
                    <ChevronIcon />
                  </div>
                </div>
              </button>
              <div className="lead-switch">
                <button
                  className="switch"
                  role="switch"
                  aria-checked={lead.active}
                  aria-label="Toggle Lior"
                  onClick={() => mutate("/api/team", { id: lead.id }, lead.active ? "Lior is paused." : "Lior is back on duty.")}
                />
                <span className={`state ${lead.active ? "on" : "off"}`}>{lead.active ? "Active" : "Paused"}</span>
              </div>
            </div>
          )}
          <div className="team-grid">
            {specialists.map((member) => (
              <article key={member.id} className={`card member${member.active ? "" : " off"}`}>
                <div className="member-top">
                  <div className="m-av">{member.initial}</div>
                  <button
                    className="switch"
                    role="switch"
                    aria-checked={member.active}
                    aria-label={`Toggle ${member.name}`}
                    onClick={() => mutate("/api/team", { id: member.id }, `${member.name} is ${member.active ? "paused" : "back on duty"}.`)}
                  />
                </div>
                <button type="button" className="member-open" onClick={() => openTeamMember(member)}>
                  <div><h3>{member.name}</h3><div className="role">{member.role}</div></div>
                  <ul className="owns">{member.owns.map((line) => <li key={line}>{line}</li>)}</ul>
                  <div className="member-foot"><span>{member.footnote}</span><span className={`state ${member.active ? "on" : "off"}`}>{member.active ? "Active" : "Paused"}</span></div>
                  <div className="biz-open">
                    <span>Tap to open duties</span>
                    <ChevronIcon />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      <nav className="tabbar" aria-label="Rooms">
        {VIEWS.map((item) => (
          <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => { closeSheets(); setView(item.id); }}>
            <RoomIcon id={item.id} />
            {item.short}
          </button>
        ))}
      </nav>

      {openEvent && (
        <Sheet title={openEvent.title} eyebrow={openEvent.time} onClose={closeSheets}>
          <p className="sheet-copy">{openEvent.detail}</p>
          <div className="sheet-meta"><span className="tag">{openEvent.tag}</span></div>
          <CopyForLiorButton
            id={`sch-${openEvent.id}`}
            text={schedulePrompt(openEvent)}
            copiedId={copiedId}
            onCopied={markCopied}
            wide
          />
          <button
            type="button"
            className="solid-btn"
            onClick={() => mutate("/api/briefing", { action: "delete-schedule", id: openEvent.id }, "Schedule item removed").then((ok) => {
              if (ok) closeSheets();
            })}
          >
            Delete from schedule
          </button>
        </Sheet>
      )}

      {openReel && (
        <Sheet title="Edit reel" eyebrow={openReel.day} onClose={closeSheets}>
          <form
            className="stack-form"
            onSubmit={(event) => {
              event.preventDefault();
              mutate(
                "/api/content",
                { action: "update-reel", id: openReel.id, title: reelEditTitle, hook: reelEditHook },
                "Reel updated",
              ).then((ok) => {
                if (ok) closeSheets();
              });
            }}
          >
            <input value={reelEditTitle} onChange={(event) => setReelEditTitle(event.target.value)} placeholder="Reel title" aria-label="Edit reel title" />
            <input value={reelEditHook} onChange={(event) => setReelEditHook(event.target.value)} placeholder="Hook" aria-label="Edit reel hook" />
            <button className="solid-btn" type="submit">Save reel</button>
          </form>
          <button
            type="button"
            className="status"
            data-s={openReel.status}
            style={{ marginTop: 12 }}
            onClick={() => mutate("/api/content", { id: openReel.id }, `Moved to ${REEL_STATUSES[(openReel.status + 1) % 4]}`).then((ok) => {
              if (!ok) return;
              setOpenReel({ ...openReel, status: ((openReel.status + 1) % 4) as Reel["status"] });
            })}
          >
            {REEL_STATUSES[openReel.status]}
          </button>
          <button
            type="button"
            className="solid-btn"
            style={{ marginTop: 12 }}
            onClick={() => mutate("/api/content", { action: "delete-reel", id: openReel.id }, "Reel deleted").then((ok) => {
              if (ok) closeSheets();
            })}
          >
            Delete reel
          </button>
        </Sheet>
      )}

      {openBiz && (
        <Sheet title={openBiz.name} eyebrow={openBiz.kind} onClose={closeSheets}>
          <div className="sheet-pills">
            <span className={`pill ${openBiz.pill}`}>{openBiz.pillLabel}</span>
            <span className="meta">{bizTasks.filter((item) => !item.done).length} open</span>
          </div>
          <p className="sheet-copy">{openBiz.next}</p>
          <ul className="todo sheet-todo">
            {bizTasks.length === 0 ? (
              <li className="empty-row">No tasks yet. Add the first one below.</li>
            ) : bizTasks.map((item) => (
              <li key={item.id} className={item.done ? "done" : ""}>
                <button
                  type="button"
                  className="todo-main"
                  role="checkbox"
                  aria-checked={item.done}
                  onClick={() => mutate("/api/businesses", { action: "toggle-task", id: item.id })}
                >
                  <span className="check"><CheckIcon /></span>
                  <span className="txt">
                    <b>{item.title}</b>
                    <small>
                      {item.due ? <span className="prio">{item.due}</span> : "No due date"}
                      {" · "}
                      <span className={`prio ${item.priority}`}>{PRIORITY_LABEL[item.priority]}</span>
                    </small>
                  </span>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Delete ${item.title}`}
                  onClick={() => mutate("/api/businesses", { action: "delete-task", id: item.id }, "Task deleted")}
                >
                  ×
                </button>
                <CopyForLiorButton
                  id={`biz-${item.id}`}
                  text={businessTaskPrompt(item, openBiz.name)}
                  copiedId={copiedId}
                  onCopied={markCopied}
                  wide
                />
              </li>
            ))}
          </ul>
          <form
            className="stack-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!bizTaskTitle.trim()) return;
              mutate(
                "/api/businesses",
                {
                  action: "add-task",
                  businessId: openBiz.id,
                  title: bizTaskTitle,
                  due: bizTaskDue,
                  priority: bizTaskPriority,
                },
                "Task saved",
              ).then((ok) => {
                if (!ok) return;
                setBizTaskTitle("");
                setBizTaskDue("");
                setBizTaskPriority("normal");
              });
            }}
          >
            <input value={bizTaskTitle} onChange={(event) => setBizTaskTitle(event.target.value)} placeholder="Add a task" aria-label="New business task" />
            <div className="form-row">
              <input value={bizTaskDue} onChange={(event) => setBizTaskDue(event.target.value)} placeholder="Due date (optional)" aria-label="Task due date" />
              <select className="field" value={bizTaskPriority} onChange={(event) => setBizTaskPriority(event.target.value as TaskPriority)} aria-label="Task priority">
                {TASK_PRIORITIES.map((level) => <option key={level} value={level}>{PRIORITY_LABEL[level]}</option>)}
              </select>
            </div>
            <button className="solid-btn" type="submit">Add task</button>
          </form>
          <label className="sheet-label" htmlFor="biz-note">House note</label>
          <textarea
            id="biz-note"
            className="note-edit"
            value={bizNote}
            onChange={(event) => setBizNote(event.target.value)}
            onBlur={() => {
              if (bizNote !== openBiz.note) {
                mutate("/api/businesses", { id: openBiz.id, note: bizNote }, "Note saved");
              }
            }}
          />
        </Sheet>
      )}

      {openMember && (
        <Sheet title={openMember.name} eyebrow={openMember.role} onClose={closeSheets}>
          <div className="sheet-switch">
            <span>{openMember.active ? "On duty" : "Paused"}</span>
            <button
              className="switch"
              role="switch"
              aria-checked={openMember.active}
              aria-label={`Toggle ${openMember.name}`}
              onClick={() => mutate("/api/team", { id: openMember.id }, `${openMember.name} is ${openMember.active ? "paused" : "back on duty"}.`)}
            />
          </div>
          <ul className="todo sheet-todo">
            {memberItems.map((item) => (
              <li key={item.id} className={item.done ? "done" : ""}>
                <button
                  type="button"
                  className="todo-main"
                  role="checkbox"
                  aria-checked={item.done}
                  onClick={() => mutate("/api/team", { action: "toggle-item", id: item.id })}
                >
                  <span className="check"><CheckIcon /></span>
                  <span className="txt"><b>{item.text}</b></span>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Delete ${item.text}`}
                  onClick={() => mutate("/api/team", { action: "delete-item", id: item.id }, "Duty removed")}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <form
            className="quick-add"
            onSubmit={(event) => {
              event.preventDefault();
              if (!teamDraft.trim()) return;
              mutate("/api/team", { action: "add-item", memberId: openMember.id, text: teamDraft }, "Duty added").then((ok) => {
                if (ok) setTeamDraft("");
              });
            }}
          >
            <input value={teamDraft} onChange={(event) => setTeamDraft(event.target.value)} placeholder="Add a duty" aria-label="Add a duty" />
            <button type="submit">Add</button>
          </form>
        </Sheet>
      )}

      <div className={`toast${toast ? " show" : ""}`}>{toast}</div>
    </div>
  );
}
