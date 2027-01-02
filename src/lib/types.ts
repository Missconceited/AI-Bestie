export type ViewId = "today" | "lior" | "content" | "businesses" | "team";

export type TaskPriority = "high" | "normal" | "low";

export type Priority = {
  id: string;
  title: string;
  detail: string;
  due: string;
  done: boolean;
  priority?: TaskPriority;
};

export type BusinessTask = {
  id: string;
  businessId: string;
  title: string;
  due: string;
  priority: TaskPriority;
  done: boolean;
  createdAt: string;
};

export type TeamItem = {
  id: string;
  memberId: string;
  text: string;
  done: boolean;
};

export type ScheduleItem = {
  id: string;
  time: string;
  start: string;
  title: string;
  detail: string;
  tag: string;
};

export type DelegationStatus = "queued" | "working" | "done";

export type Delegation = {
  id: string;
  text: string;
  assignee: string;
  status: DelegationStatus;
  createdAt: string;
  planTitle: string;
  planIntro: string;
  planSteps: { who: string; name: string; step: string }[];
  planFoot: string;
};

export type ReelStatus = 0 | 1 | 2 | 3;

export type Reel = {
  id: string;
  day: string;
  title: string;
  hook: string;
  status: ReelStatus;
};

export type Hook = {
  id: string;
  text: string;
};

export type FilmItem = {
  id: string;
  text: string;
  done: boolean;
};

export type Business = {
  id: string;
  logo: string;
  name: string;
  kind: string;
  pill: "on" | "soon" | "wait";
  pillLabel: string;
  metricA: string;
  metricALabel: string;
  metricB: string;
  metricBLabel: string;
  goal: number;
  next: string;
  note: string;
};

export type TeamMember = {
  id: string;
  initial: string;
  name: string;
  role: string;
  owns: string[];
  footnote: string;
  active: boolean;
  lead?: boolean;
};

export type HandledItem = {
  id: string;
  initial: string;
  title: string;
  detail: string;
  status: "done" | "working" | "calendar" | "checked";
};

export type BestieState = {
  note: string;
  noteStats: { handled: string; givenBack: string };
  briefingKey?: string;
  kitSales?: { amount: string; count: string; buyers: string };
  carryover?: string[];
  waitingCount?: number;
  scheduleDate: string;
  schedule: ScheduleItem[];
  priorities: Priority[];
  handled: HandledItem[];
  delegations: Delegation[];
  reels: Reel[];
  hooks: Hook[];
  film: FilmItem[];
  businesses: Business[];
  businessTasks: BusinessTask[];
  team: TeamMember[];
  teamItems: TeamItem[];
  updatedAt: string;
};

export const TASK_PRIORITIES: TaskPriority[] = ["high", "normal", "low"];

export const ASSIGNEES = [
  "Lior",
  "After Yes Bestie",
  "Elevate Her Bestie",
  "Koil Beauty Bestie",
  "Zenvori Bestie",
  "Book Bestie",
  "Construction Bestie",
  "AI Academy Bestie",
  "After Yes",
  "Elevate Her",
  "Koil Beauty Institute",
  "Zenvori",
  "The S. Robinson Group",
  "Build Your Bestie",
] as const;

export const REEL_STATUSES = ["Idea", "Scripted", "Filmed", "Posted"] as const;
export const DELEGATION_STATUSES: DelegationStatus[] = ["queued", "working", "done"];
