import { updateBusinessNote } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (typeof body.id !== "string" || !body.id) return fail("Business id is required");
    return json(await updateBusinessNote(body.id.slice(0, 40), String(body.note ?? "")));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save the note";
    return fail(message, 400);
  }
}
