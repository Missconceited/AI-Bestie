import { addTeamItem, deleteTeamItem, toggleTeam, toggleTeamItem } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (body.action === "add-item") {
      return json(await addTeamItem(String(body.memberId ?? "").slice(0, 40), String(body.text ?? "")));
    }
    if (body.action === "toggle-item") {
      if (typeof body.id !== "string" || !body.id) return fail("Duty id is required");
      return json(await toggleTeamItem(body.id.slice(0, 40)));
    }
    if (body.action === "delete-item") {
      if (typeof body.id !== "string" || !body.id) return fail("Duty id is required");
      return json(await deleteTeamItem(body.id.slice(0, 40)));
    }
    if (typeof body.id !== "string" || !body.id) return fail("Bestie id is required");
    return json(await toggleTeam(body.id.slice(0, 40)));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the team";
    return fail(message, 400);
  }
}
