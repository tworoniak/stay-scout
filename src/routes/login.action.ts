import type { ActionFunctionArgs } from 'react-router-dom';
import { redirect } from 'react-router-dom';
import { z } from 'zod';
import { setSession } from '../app/auth';

const LoginSchema = z.object({
  name: z.string().min(1),
  role: z.enum(['guest', 'host']),
  from: z.string().optional(),
});

export async function loginAction({ request }: ActionFunctionArgs) {
  const fd = Object.fromEntries(await request.formData());
  const parsed = LoginSchema.safeParse(fd);
  if (!parsed.success) return null;

  setSession({
    user: {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      role: parsed.data.role,
    },
  });

  const dest =
    parsed.data.from && parsed.data.from.startsWith('/')
      ? parsed.data.from
      : '/';
  throw redirect(dest);
}
