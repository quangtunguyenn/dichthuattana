import { handle, ok } from "@/server/http";
import { createLead } from "@/server/services/leads";

export const POST = handle(async (request: Request) => {
  const body = await request.json().catch(() => null);
  return ok(await createLead(body), { status: 201 });
});
