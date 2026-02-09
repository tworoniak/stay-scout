import type { LoaderFunctionArgs } from 'react-router-dom';
import { listStays } from '../../api/client';

export async function staysLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') ?? '';
  const stays = await listStays(q);
  return { stays, q };
}
