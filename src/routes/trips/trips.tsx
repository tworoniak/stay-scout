import { Link, useLoaderData } from 'react-router-dom';
import type { Booking } from '../../api/types';

export default function Trips() {
  const { bookings } = useLoaderData() as { bookings: Booking[] };

  return (
    <div className='rounded-xl border p-4'>
      <h1 className='text-xl font-semibold'>Trips</h1>
      <div className='mt-3 space-y-2'>
        {bookings.map((b) => (
          <div key={b.id} className='rounded-lg border p-3'>
            <div className='text-sm opacity-70'>
              {b.startDate} → {b.endDate} · {b.status}
            </div>
            <div className='mt-2 flex gap-2'>
              <Link className='underline' to={`/trips/${b.id}`}>
                Details
              </Link>
              {b.status !== 'canceled' && (
                <Link className='underline' to={`/trips/${b.id}/cancel`}>
                  Cancel
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
