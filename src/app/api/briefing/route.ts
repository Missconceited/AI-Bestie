import { applyBriefing } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = await readJson(request);
    return json(await applyBriefing(body));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the briefing";
    return fail(message === "Request is too large" ? message : "Could not update the briefing", 400);
  }
}
