import type { BusinessTask, Delegation, Priority, ScheduleItem, TaskPriority } from "./types";

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  high: "High",
  normal: "Normal",
  low: "Low",
};

function line(label: string, value?: string | null): string {
  const clean = value?.trim();
  return clean ? `${label}: ${clean}` : "";
}

export function liorPrompt(title: string, extras: Array<string | undefined> = []): string {
  const body = extras.map((item) => item?.trim()).filter(Boolean);
  return [`Hey Lior — please handle this task: ${title.trim()}`, ...body].join("\n");
}

export function priorityPrompt(item: Priority): string {
  return liorPrompt(item.title, [
    line("Due", item.due),
    item.priority ? line("Priority", PRIORITY_LABEL[item.priority]) : "",
    line("Notes", item.detail),
  ]);
}

export function schedulePrompt(item: ScheduleItem): string {
  return liorPrompt(item.title, [
    line("When", item.time),
    line("Notes", item.detail),
    line("Tag", item.tag),
  ]);
}

export function businessTaskPrompt(item: BusinessTask, businessName: string): string {
  return liorPrompt(item.title, [
    line("Business", businessName),
    line("Due", item.due),
    line("Priority", PRIORITY_LABEL[item.priority]),
  ]);
}

export function delegationPrompt(item: Delegation): string {
  return liorPrompt(item.text, [
    line("Assigned to", item.assignee),
    line("Status", item.status),
    line("Plan", item.planTitle),
    line("Notes", item.planIntro),
  ]);
}

export function allOpenLiorPrompt(items: Delegation[]): string {
  const open = items.filter((item) => item.status !== "done");
  if (open.length === 0) return "";
  return [
    "Hey Lior — please handle these open tasks:",
    ...open.map((item, index) => `${index + 1}. ${delegationPrompt(item).replace("Hey Lior — please handle this task: ", "")}`),
  ].join("\n\n");
}
