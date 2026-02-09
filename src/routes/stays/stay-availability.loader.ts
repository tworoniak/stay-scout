import type { LoaderFunctionArgs } from 'react-router-dom';

export async function stayAvailabilityLoader({ params }: LoaderFunctionArgs) {
  const stayId = params.stayId!;
  // later: fetch blocked dates / pricing rules
  return { stayId, blockedDates: [] as string[] };
}
