import { redirect } from 'react-router-dom';
import type { Role, Session } from '../api/types';

const KEY = 'stayscout:session';

export function getSession(): Session | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function setSession(session: Session) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

export async function requireUser(request: Request) {
  const url = new URL(request.url);
  const s = getSession();
  if (!s)
    throw redirect(
      `/login?from=${encodeURIComponent(url.pathname + url.search)}`,
    );
  return s;
}

export async function requireRole(request: Request, role: Role) {
  const s = await requireUser(request);
  if (s.user.role !== role) throw redirect('/');
  return s;
}
