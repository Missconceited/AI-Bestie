import { addHook, addReel, cycleReel, deleteReel, updateReel } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (body.kind === "hook") {
      return json(await addHook(String(body.text ?? "")));
    }
    if (body.action === "update-reel") {
      if (typeof body.id !== "string" || !body.id) return fail("Reel id is required");
      return json(await updateReel(body.id.slice(0, 40), String(body.title ?? ""), String(body.hook ?? "")));
    }
    if (body.action === "delete-reel") {
      if (typeof body.id !== "string" || !body.id) return fail("Reel id is required");
      return json(await deleteReel(body.id.slice(0, 40)));
    }
    if (typeof body.id === "string" && body.id) {
      return json(await cycleReel(body.id.slice(0, 40)));
    }
    return json(await addReel(String(body.title ?? ""), String(body.hook ?? ""), String(body.day ?? "")));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update content";
    return fail(message, 400);
  }
}
