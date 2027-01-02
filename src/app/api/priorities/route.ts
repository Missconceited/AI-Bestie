import { addPriority, deletePriority, togglePriority } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (body.action === "delete") {
      if (typeof body.id !== "string" || !body.id) return fail("Priority id is required");
      return json(await deletePriority(body.id.slice(0, 40)));
    }
    if (typeof body.id === "string" && body.id) {
      return json(await togglePriority(body.id.slice(0, 40)));
    }
    return json(
      await addPriority(
        String(body.title ?? ""),
        String(body.detail ?? ""),
        String(body.due ?? ""),
        body.priority,
      ),
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update priorities";
    return fail(message, 400);
  }
}
