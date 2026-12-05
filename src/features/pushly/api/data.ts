import 'server-only';
import { getDb } from '@/lib/db';

export type SiteRow = {
  id: string;
  name: string | null;
  origin: string | null;
  created: number | null;
  subscribers: number;
  campaigns: number;
};

export type Totals = { sites: number; subscribers: number; campaigns: number; clicks: number };

export async function getSites(): Promise<SiteRow[]> {
  const db = getDb();
  if (!db) return [];
  const { results } = await db
    .prepare(
      `SELECT s.id, s.name, s.origin, s.created,
              (SELECT COUNT(*) FROM subscribers su WHERE su.site_id = s.id AND su.status = 'active') AS subscribers,
              (SELECT COUNT(*) FROM campaigns c WHERE c.site_id = s.id) AS campaigns
         FROM sites s
        ORDER BY s.created DESC
        LIMIT 100`
    )
    .all<SiteRow>();
  return results ?? [];
}

export async function getTotals(): Promise<Totals> {
  const db = getDb();
  if (!db) return { sites: 0, subscribers: 0, campaigns: 0, clicks: 0 };
  const row = await db
    .prepare(
      `SELECT (SELECT COUNT(*) FROM sites) AS sites,
              (SELECT COUNT(*) FROM subscribers WHERE status = 'active') AS subscribers,
              (SELECT COUNT(*) FROM campaigns) AS campaigns,
              (SELECT COALESCE(SUM(clicks), 0) FROM campaigns) AS clicks`
    )
    .first<Totals>();
  return row ?? { sites: 0, subscribers: 0, campaigns: 0, clicks: 0 };
}
