import {
  addBusinessTask,
  deleteBusinessTask,
  toggleBusinessTask,
  updateBusinessNote,
} from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    const action = typeof body.action === "string" ? body.action : "";
    if (action === "add-task") {
      return json(
        await addBusinessTask(
          String(body.businessId ?? "").slice(0, 40),
          String(body.title ?? ""),
          String(body.due ?? ""),
          body.priority,
        ),
      );
    }
    if (action === "toggle-task") {
      if (typeof body.id !== "string" || !body.id) return fail("Task id is required");
      return json(await toggleBusinessTask(body.id.slice(0, 40)));
    }
    if (action === "delete-task") {
      if (typeof body.id !== "string" || !body.id) return fail("Task id is required");
      return json(await deleteBusinessTask(body.id.slice(0, 40)));
    }
    if (typeof body.id !== "string" || !body.id) return fail("Business id is required");
    return json(await updateBusinessNote(body.id.slice(0, 40), String(body.note ?? "")));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the business";
    return fail(message, 400);
  }
}
