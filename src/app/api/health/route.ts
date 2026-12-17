import { handle, ok } from "@/server/http";
import { getHealth } from "@/server/services/health";

export const GET = handle(async () => ok(await getHealth()));
