import type { LoaderFunctionArgs } from 'react-router-dom';
import { getStay } from '../../api/client';

export async function stayLayoutLoader({ params }: LoaderFunctionArgs) {
  const stayId = params.stayId!;
  const stay = await getStay(stayId);
  return { stay };
}
