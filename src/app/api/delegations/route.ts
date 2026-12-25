import { addDelegation, cycleDelegation, setDelegationStatus } from "@/lib/store";
import { fail, guard, json, readJson } from "@/lib/http";
import { DELEGATION_STATUSES, type DelegationStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    if (typeof body.id === "string" && body.id) {
      if (typeof body.status === "string" && DELEGATION_STATUSES.includes(body.status as DelegationStatus)) {
        return json(await setDelegationStatus(body.id.slice(0, 40), body.status as DelegationStatus));
      }
      return json(await cycleDelegation(body.id.slice(0, 40)));
    }
    return json(await addDelegation(String(body.text ?? ""), String(body.assignee ?? "Lior")));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the queue";
    return fail(message, 400);
  }
}
