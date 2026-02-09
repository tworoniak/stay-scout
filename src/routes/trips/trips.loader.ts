import { requireUser } from '../../app/auth';
import type { LoaderFunctionArgs } from 'react-router-dom';
import { listBookings } from '../../api/client';

export async function tripsLoader({ request }: LoaderFunctionArgs) {
  await requireUser(request);
  const bookings = await listBookings();
  return { bookings };
}
