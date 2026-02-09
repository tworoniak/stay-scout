import type { LoaderFunctionArgs } from 'react-router-dom';
import { listReviews } from '../../api/client';

export async function stayReviewsLoader({ params }: LoaderFunctionArgs) {
  const stayId = params.stayId!;
  const reviews = await listReviews(stayId);
  return { reviews };
}
