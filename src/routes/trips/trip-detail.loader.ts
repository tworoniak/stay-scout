import type { LoaderFunctionArgs } from 'react-router-dom';
import { requireUser } from '../../app/auth';
import { listBookings } from '../../api/client';

export async function tripDetailLoader({
  request,
  params,
}: LoaderFunctionArgs) {
  await requireUser(request);
  const all = await listBookings();
  const trip = all.find((b) => b.id === params.tripId);
  if (!trip) throw new Response('Trip not found', { status: 404 });
  return { trip };
}
