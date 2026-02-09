import { getSession } from './auth';
import type { RootLoaderData } from '../api/types';

export async function rootLoader(): Promise<RootLoaderData> {
  return { session: getSession() };
}
