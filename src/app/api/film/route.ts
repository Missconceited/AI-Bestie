import { addFilm, deleteFilm, toggleFilm } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (body.action === "add") {
      return json(await addFilm(String(body.text ?? "")));
    }
    if (body.action === "delete") {
      if (typeof body.id !== "string" || !body.id) return fail("Checklist id is required");
      return json(await deleteFilm(body.id.slice(0, 40)));
    }
    if (typeof body.id !== "string" || !body.id) return fail("Checklist id is required");
    return json(await toggleFilm(body.id.slice(0, 40)));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the checklist";
    return fail(message, 400);
  }
}
