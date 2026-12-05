import { getTotals, getSites } from '@/features/pushly/api/data';

export const dynamic = 'force-dynamic';

const cards = [
  { key: 'sites', label: 'Sites' },
  { key: 'subscribers', label: 'Active subscribers' },
  { key: 'campaigns', label: 'Campaigns sent' },
  { key: 'clicks', label: 'Clicks' }
] as const;

export default async function OverviewPage() {
  const [totals, sites] = await Promise.all([getTotals(), getSites()]);
  return (
    <div className='flex flex-col gap-6 p-6'>
      <h1 className='text-2xl font-semibold'>Overview</h1>
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {cards.map((c) => (
          <div key={c.key} className='rounded-xl border bg-card p-5'>
            <p className='text-sm text-muted-foreground'>{c.label}</p>
            <p className='mt-2 text-3xl font-semibold tabular-nums'>{totals[c.key].toLocaleString()}</p>
          </div>
        ))}
      </div>
      <div className='rounded-xl border bg-card p-5'>
        <h2 className='mb-3 text-lg font-medium'>Top sites</h2>
        {sites.length === 0 ? (
          <p className='text-sm text-muted-foreground'>No data yet. Bind this Worker to the product D1 (DB).</p>
        ) : (
          <ul className='divide-y'>
            {sites.slice(0, 5).map((s) => (
              <li key={s.id} className='flex items-center justify-between py-2 text-sm'>
                <span className='font-medium'>{s.name || s.origin || s.id}</span>
                <span className='tabular-nums text-muted-foreground'>{s.subscribers.toLocaleString()} subscribers</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
