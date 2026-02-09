import type { ActionFunctionArgs } from 'react-router-dom';
import { z } from 'zod';
import { addReview } from '../../api/client';

const ReviewSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  body: z.string().min(5, 'Write at least 5 characters.').max(300),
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

export async function stayReviewsAction({
  request,
  params,
}: ActionFunctionArgs) {
  const stayId = params.stayId!;
  const fd = Object.fromEntries(await request.formData());

  const parsed = ReviewSchema.safeParse(fd);
  if (!parsed.success) {
    return jsonResponse(
      { fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  await addReview(stayId, parsed.data.rating, parsed.data.body);
  return null;
}
