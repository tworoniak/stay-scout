import type { ActionFunctionArgs } from 'react-router-dom';
import { z } from 'zod';

const BookingSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
});

function jsonResponse(data: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...(init?.headers ?? {}),
    },
  });
}

export async function stayAvailabilityAction({
  request,
  params,
}: ActionFunctionArgs) {
  const stayId = params.stayId!;
  const fd = Object.fromEntries(await request.formData());

  const parsed = BookingSchema.safeParse(fd);

  if (!parsed.success) {
    return jsonResponse(
      { fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Later: actually create booking in db/API
  return jsonResponse({
    ok: true,
    stayId,
    booking: parsed.data,
    status: 'pending',
  });
}
