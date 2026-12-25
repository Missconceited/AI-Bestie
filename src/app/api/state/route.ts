import { fail, guard, json } from "@/lib/http";
import { getState } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    return json(await getState());
  } catch (error) {
    console.error("state_get_failed");
    return fail("Could not load Bestie HQ", 500);
  }
}
