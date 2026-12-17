import "server-only";
import { env } from "@/server/env";

export async function getHealth() {
  return { status: "ok" as const, env: env.NODE_ENV, time: new Date().toISOString() };
}
