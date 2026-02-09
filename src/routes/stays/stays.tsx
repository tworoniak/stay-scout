import {
  Form,
  useFetcher,
  useLoaderData,
  useSearchParams,
} from 'react-router-dom';
import type { Stay } from '../../api/types';

export default function Stays() {
  const { stays, q } = useLoaderData() as { stays: Stay[]; q: string };
  const [params] = useSearchParams();
  const fetcher = useFetcher<{ updated: Stay }>();

  // optimistic: if fetcher has a pending form submission for a stayId, flip that card’s favorite state
  const pendingStayId = fetcher.formData?.get('stayId')?.toString();
  const pendingIntent = fetcher.formData?.get('intent')?.toString();

  return (
    <div className='space-y-4'>
      <h1 className='text-xl font-semibold'>Stays</h1>

      <Form method='get' className='flex gap-2'>
        <input
          name='q'
          defaultValue={q}
          placeholder='Search by city or title…'
          className='w-full rounded-lg border px-3 py-2'
        />
        <button className='rounded-lg border px-3 py-2'>Search</button>
      </Form>

      <div className='grid gap-3 sm:grid-cols-2'>
        {stays.map((s) => {
          const optimisticFavorite =
            pendingIntent === 'toggle-favorite' && pendingStayId === s.id
              ? !s.isFavorite
              : s.isFavorite;

          return (
            <div key={s.id} className='rounded-xl border p-4'>
              <div className='flex items-start justify-between gap-2'>
                <div>
                  <a className='font-medium underline' href={`/stays/${s.id}`}>
                    {s.title}
                  </a>
                  <p className='text-sm opacity-70'>{s.city}</p>
                  <p className='mt-2'>${s.pricePerNight}/night</p>
                </div>

                <fetcher.Form method='post'>
                  <input type='hidden' name='intent' value='toggle-favorite' />
                  <input type='hidden' name='stayId' value={s.id} />
                  <button
                    className='rounded-lg border px-3 py-2 text-sm'
                    aria-label='Toggle favorite'
                  >
                    {optimisticFavorite ? '♥' : '♡'}
                  </button>
                </fetcher.Form>
              </div>
            </div>
          );
        })}
      </div>

      <p className='text-xs opacity-60'>
        Query string now: <code>{params.toString() || '(none)'}</code>
      </p>
    </div>
  );
}
