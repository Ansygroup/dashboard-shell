import { getSites } from '@/features/pushly/api/data';

export const dynamic = 'force-dynamic';

export default async function SitesPage() {
  const sites = await getSites();
  return (
    <div className='flex flex-col gap-4 p-6'>
      <h1 className='text-2xl font-semibold'>Sites</h1>
      <div className='overflow-x-auto rounded-xl border bg-card'>
        <table className='w-full text-sm'>
          <thead className='border-b text-left text-muted-foreground'>
            <tr>
              <th className='px-4 py-3'>Site</th>
              <th className='px-4 py-3'>Origin</th>
              <th className='px-4 py-3 text-right'>Subscribers</th>
              <th className='px-4 py-3 text-right'>Campaigns</th>
            </tr>
          </thead>
          <tbody>
            {sites.length === 0 ? (
              <tr>
                <td className='px-4 py-6 text-muted-foreground' colSpan={4}>
                  No data yet. Bind this Worker to the product D1 (DB).
                </td>
              </tr>
            ) : (
              sites.map((s) => (
                <tr key={s.id} className='border-b last:border-0'>
                  <td className='px-4 py-3 font-medium'>{s.name || '-'}</td>
                  <td className='px-4 py-3 text-muted-foreground'>{s.origin || '-'}</td>
                  <td className='px-4 py-3 text-right tabular-nums'>{s.subscribers.toLocaleString()}</td>
                  <td className='px-4 py-3 text-right tabular-nums'>{s.campaigns.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
