// Cloudflare D1 access for the dashboard Workers.
// Each deployment binds its own product database as DB (see wrangler.jsonc).
import { getCloudflareContext } from '@opennextjs/cloudflare';

export type D1 = {
  prepare(sql: string): {
    bind(...args: unknown[]): {
      all<T = unknown>(): Promise<{ results: T[] }>;
      first<T = unknown>(): Promise<T | null>;
      run(): Promise<unknown>;
    };
    all<T = unknown>(): Promise<{ results: T[] }>;
    first<T = unknown>(): Promise<T | null>;
  };
};

export function getDb(): D1 | null {
  try {
    const env = getCloudflareContext().env as { DB?: D1 };
    return env.DB ?? null;
  } catch {
    return null;
  }
}
