export const HQ_TZ = "America/New_York";

export function atlantaNow(date = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: HQ_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return new Date(
    Number(get("year")),
    Number(get("month")) - 1,
    Number(get("day")),
    Number(get("hour")),
    Number(get("minute")),
    Number(get("second")),
  );
}

export function atlantaDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: HQ_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function atlantaWeekday(date = new Date()): number {
  const label = new Intl.DateTimeFormat("en-US", { timeZone: HQ_TZ, weekday: "short" }).format(date);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(label);
}

export function formatAtlantaDate(date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: HQ_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatAtlantaClock(date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: HQ_TZ,
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function greetingWord(date = new Date()): string {
  const hour = atlantaNow(date).getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function atlantaMinutes(date = new Date()): number {
  const local = atlantaNow(date);
  return local.getHours() * 60 + local.getMinutes();
}
