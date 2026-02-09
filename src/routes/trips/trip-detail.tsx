import { useLoaderData, useFetcher } from 'react-router-dom';
import type { Booking } from '../../api/types';

export default function TripDetail() {
  const { trip } = useLoaderData() as { trip: Booking };
  const fetcher = useFetcher();

  return (
    <div className='rounded-xl border p-4 space-y-3'>
      <h1 className='text-xl font-semibold'>Trip {trip.id}</h1>
      <p className='opacity-70'>
        {trip.startDate} → {trip.endDate} · {trip.status}
      </p>

      {trip.status !== 'canceled' && (
        <fetcher.Form method='post' action={`/trips/${trip.id}/cancel`}>
          <button className='rounded-lg border px-3 py-2 text-sm'>
            Cancel booking
          </button>
        </fetcher.Form>
      )}
    </div>
  );
}
