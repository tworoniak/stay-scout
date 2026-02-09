import type { ActionFunctionArgs } from 'react-router-dom';
import { redirect } from 'react-router-dom';
import { requireUser } from '../../app/auth';
import { cancelBooking } from '../../api/client';

export async function tripCancelAction({
  request,
  params,
}: ActionFunctionArgs) {
  await requireUser(request);
  const id = params.tripId!;
  await cancelBooking(id);
  throw redirect(`/trips/${id}`);
}
