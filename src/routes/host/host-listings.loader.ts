export async function hostListingsLoader() {
  // later: fetch listings owned by host
  return { listings: [] as Array<{ id: string; title: string }> };
}
