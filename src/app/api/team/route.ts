import { toggleTeam } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (typeof body.id !== "string" || !body.id) return fail("Bestie id is required");
    return json(await toggleTeam(body.id.slice(0, 40)));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the team";
    return fail(message, 400);
  }
}
