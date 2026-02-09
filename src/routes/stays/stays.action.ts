import type { ActionFunctionArgs } from 'react-router-dom';
import { toggleFavorite } from '../../api/client';

export async function staysAction({ request }: ActionFunctionArgs) {
  const fd = await request.formData();
  const intent = String(fd.get('intent') ?? '');
  if (intent !== 'toggle-favorite') return null;

  const stayId = String(fd.get('stayId') ?? '');
  if (!stayId) throw new Response('Missing stayId', { status: 400 });

  const updated = await toggleFavorite(stayId);
  return { updated };
}
