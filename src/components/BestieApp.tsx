"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ASSIGNEES,
  REEL_STATUSES,
  type BestieState,
  type ViewId,
} from "@/lib/types";
import {
  atlantaMinutes,
  formatAtlantaClock,
  formatAtlantaDate,
  greetingWord,
} from "@/lib/time";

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

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L19 7" />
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
  const res = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers || {}) },
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Request failed");
  }
  return res.json();
}

export default function BestieApp() {
  const [state, setState] = useState<BestieState | null>(null);
  const [view, setView] = useState<ViewId>("today");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [clock, setClock] = useState("");
  const [priorityDraft, setPriorityDraft] = useState("");
  const [taskDraft, setTaskDraft] = useState("");
  const [assignee, setAssignee] = useState("Lior");
  const [reelTitle, setReelTitle] = useState("");
  const [reelHook, setReelHook] = useState("");
  const [hookDraft, setHookDraft] = useState("");
  const [showInstall, setShowInstall] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }, []);

  const load = useCallback(async () => {
    const next = (await api("/api/state")) as BestieState;
    setState(next);
    setError("");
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
    const dismissed = window.localStorage.getItem("bhq-install-dismissed") === "1";
    setShowInstall(Boolean(ios && !standalone && !dismissed));
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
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

  async function mutate(path: string, body: unknown, ok?: string) {
    if (busy) return;
    setBusy(true);
    try {
      const next = (await api(path, { method: "POST", body: JSON.stringify(body) })) as BestieState;
      setState(next);
      if (ok) showToast(ok);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not save");
    } finally {
      setBusy(false);
    }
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
              <div className="note-stat"><b>{state.noteStats.handled}</b><small>tasks handled</small></div>
              <div className="note-stat"><b>{state.noteStats.givenBack}</b><small>given back</small></div>
            </div>
          </div>

          <div className="stats">
            <div className="stat"><div className="ico"><Svg><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Svg></div><div><b>{state.schedule.length}</b><small>events today</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M9 11l3 3 7-7" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></Svg></div><div><b>{waiting}</b><small>waiting on you</small></div></div>
            <div className="stat"><div className="ico"><Svg><path d="M4 12l5 5L20 6" /></Svg></div><div><b>{state.handled.filter((item) => item.status === "done").length}</b><small>done by your Besties</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M10 9l5 3-5 3V9z" /></Svg></div><div><b>{state.reels.filter((reel) => reel.status < 3).length}</b><small>reels still in motion</small></div></div>
          </div>

          <div className="grid-today">
            <div className="card">
              <div className="card-head"><h2>Today’s Schedule</h2><span className="meta">{state.schedule.length} events · Atlanta time</span></div>
              <ul className="timeline">
                {state.schedule.map((item, index) => (
                  <li key={item.id} className={index === nextIndex ? "next" : ""}>
                    <div className="time">{item.time}</div>
                    <div className="rail"><i /></div>
                    <div className="event">
                      <div><b>{item.title}</b><small>{item.detail}</small></div>
                      <span className={`tag${index === nextIndex ? " dark" : ""}`}>{index === nextIndex ? "Next up" : item.tag}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stack">
              <div className="card">
                <div className="card-head"><h2>Top Priorities</h2><span className="meta">{approved} of {state.priorities.length} done</span></div>
                <ul className="todo">
                  {state.priorities.map((item) => (
                    <li
                      key={item.id}
                      className={item.done ? "done" : ""}
                      role="checkbox"
                      aria-checked={item.done}
                      tabIndex={0}
                      onClick={() => mutate("/api/priorities", { id: item.id })}
                      onKeyDown={(event) => {
                        if (event.key === " " || event.key === "Enter") {
                          event.preventDefault();
                          mutate("/api/priorities", { id: item.id });
                        }
                      }}
                    >
                      <span className="check"><CheckIcon /></span>
                      <span className="txt"><b>{item.title}</b><small>{item.detail}{item.due ? <> · <span className="prio">{item.due}</span></> : null}</small></span>
                    </li>
                  ))}
                </ul>
                <div className="progress"><i style={{ width: `${state.priorities.length ? (approved / state.priorities.length) * 100 : 0}%` }} /></div>
                <form
                  className="quick-add"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!priorityDraft.trim()) return;
                    mutate("/api/priorities", { title: priorityDraft, detail: "Added by you", due: "Today" }, "Priority added");
                    setPriorityDraft("");
                  }}
                >
                  <input value={priorityDraft} onChange={(event) => setPriorityDraft(event.target.value)} placeholder="Add a priority" aria-label="Add a priority" />
                  <button type="submit">Add</button>
                </form>
              </div>

              <div className="card">
                <div className="card-head"><h2>Handled by Your Besties</h2><span className="meta">Atlanta · today</span></div>
                <ul className="handled">
                  {state.handled.map((item) => (
                    <li key={item.id}>
                      <span className="b-av">{item.initial}</span>
                      <span className="txt"><b>{item.title}</b><small>{item.detail}</small></span>
                      <span className={`badge ${item.status === "done" ? "done" : "work"}`}>{item.status === "done" ? "Done" : "Working"}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
                  mutate("/api/delegations", { text: taskDraft, assignee }, "Handed to Lior");
                  setTaskDraft("");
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
              <p className="verse">Tap a status pill to move a reel from idea to posted.</p>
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
                  <li key={reel.id} className="reel">
                    <div className="num">{index + 1}</div>
                    <div>
                      <b className="title">{reel.title}</b>
                      <span className="hook">“{reel.hook}”</span>
                      <span className="day">{reel.day}</span>
                    </div>
                    <button className="status" data-s={reel.status} onClick={() => mutate("/api/content", { id: reel.id })}>
                      {REEL_STATUSES[reel.status]}
                    </button>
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
                  mutate("/api/content", { title: reelTitle, hook: reelHook, day: "This week" }, "Reel added");
                  setReelTitle("");
                  setReelHook("");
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
                    <li
                      key={item.id}
                      className={item.done ? "done" : ""}
                      role="checkbox"
                      aria-checked={item.done}
                      tabIndex={0}
                      onClick={() => mutate("/api/film", { id: item.id })}
                    >
                      <span className="check"><CheckIcon /></span>
                      <span className="t">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={`view${view === "businesses" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">Every house, fully covered</div>
              <h1 className="page-title">My <em>Businesses</em></h1>
              <p className="verse">After Yes, Elevate Her, Koil, Zenvori, The S. Robinson Group, and Build Your Bestie.</p>
            </div>
          </div>
          <div className="summary">
            <div className="stat"><div className="ico"><Svg><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></Svg></div><div><b>6</b><small>ventures & programs</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M4 19V5M4 19h16" /><path d="M8 15l4-5 3 3 5-7" /></Svg></div><div><b>74%</b><small>avg. quarterly goal</small></div></div>
            <div className="stat"><div className="ico"><Svg><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /></Svg></div><div><b>1,240</b><small>community members</small></div></div>
            <div className="stat"><div className="ico gold"><Svg><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3z" /></Svg></div><div><b>2</b><small>launches this quarter</small></div></div>
          </div>
          <div className="biz-grid">
            {state.businesses.map((biz) => (
              <article key={biz.id} className="card biz">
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
                <textarea
                  className="note-edit"
                  defaultValue={biz.note}
                  aria-label={`${biz.name} note`}
                  onBlur={(event) => {
                    if (event.target.value !== biz.note) {
                      mutate("/api/businesses", { id: biz.id, note: event.target.value }, "Note saved");
                    }
                  }}
                />
              </article>
            ))}
          </div>
        </section>

        <section className={`view${view === "team" ? " active" : ""}`}>
          <div className="hero">
            <div>
              <div className="eyebrow">One assistant per job</div>
              <h1 className="page-title">Bestie <em>Team</em></h1>
              <p className="verse">Lior, your Lead Bestie, manages the team. Flip a switch to pause or wake a Bestie.</p>
            </div>
          </div>
          {lead && (
            <div className="lead-card">
              <div className="lead-av">{lead.initial}</div>
              <div>
                <div className="role">{lead.role}</div>
                <h2>{lead.name}</h2>
                <p>Runs the morning briefing, hands every task to the right specialist, and brings back only what needs your yes. She reports to you, and nobody else.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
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
                <div><h3>{member.name}</h3><div className="role">{member.role}</div></div>
                <ul className="owns">{member.owns.map((line) => <li key={line}>{line}</li>)}</ul>
                <div className="member-foot"><span>{member.footnote}</span><span className={`state ${member.active ? "on" : "off"}`}>{member.active ? "Active" : "Paused"}</span></div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <nav className="tabbar" aria-label="Rooms">
        {VIEWS.map((item) => (
          <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => setView(item.id)}>
            <RoomIcon id={item.id} />
            {item.short}
          </button>
        ))}
      </nav>

      <div className={`toast${toast ? " show" : ""}`}>{toast}</div>
    </div>
  );
}
