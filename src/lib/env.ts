import { getCloudflareContext } from "@opennextjs/cloudflare";

export type Env = {
  DB: D1Database;
  FICHIERS: KVNamespace;
  ADMIN_PASSWORD: string;
  SESSION_SECRET: string;
};

export function env(): Env {
  return getCloudflareContext().env as unknown as Env;
}
