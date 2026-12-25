import { addScheduleItem, applyBriefing, deleteScheduleItem } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (body.action === "add-schedule") {
      return json(await addScheduleItem(String(body.time ?? ""), String(body.title ?? ""), String(body.detail ?? "")));
    }
    if (body.action === "delete-schedule") {
      if (typeof body.id !== "string" || !body.id) return fail("Schedule id is required");
      return json(await deleteScheduleItem(body.id.slice(0, 40)));
    }
    return json(await applyBriefing(body));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the briefing";
    return fail(message === "Request is too large" ? message : "Could not update the briefing", 400);
  }
}
