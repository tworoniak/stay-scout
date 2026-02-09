import type { Booking, Review, Stay } from './types';

const db: {
  stays: Stay[];
  reviews: Review[];
  bookings: Booking[];
} = {
  stays: [
    {
      id: 's1',
      title: 'Brick Loft',
      city: 'Kansas City',
      pricePerNight: 149,
      isFavorite: false,
    },
    {
      id: 's2',
      title: 'Lake Cabin',
      city: 'Ozarks',
      pricePerNight: 189,
      isFavorite: true,
    },
    {
      id: 's3',
      title: 'Modern Studio',
      city: 'Chicago',
      pricePerNight: 129,
      isFavorite: false,
    },
  ],
  reviews: [
    {
      id: 'r1',
      stayId: 's1',
      rating: 5,
      body: 'Perfect weekend.',
      createdAt: new Date().toISOString(),
    },
  ],
  bookings: [
    {
      id: 'b1',
      stayId: 's2',
      startDate: '2026-03-10',
      endDate: '2026-03-12',
      status: 'confirmed',
    },
  ],
};

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function listStays(q?: string): Promise<Stay[]> {
  await sleep();
  const term = (q ?? '').toLowerCase();
  return db.stays.filter(
    (s) =>
      !term ||
      s.city.toLowerCase().includes(term) ||
      s.title.toLowerCase().includes(term),
  );
}

export async function getStay(stayId: string): Promise<Stay> {
  await sleep();
  const stay = db.stays.find((s) => s.id === stayId);
  if (!stay) throw new Response('Stay not found', { status: 404 });
  return stay;
}

export async function toggleFavorite(stayId: string): Promise<Stay> {
  await sleep(350);
  const stay = db.stays.find((s) => s.id === stayId);
  if (!stay) throw new Response('Stay not found', { status: 404 });
  stay.isFavorite = !stay.isFavorite;
  return stay;
}

export async function listReviews(stayId: string): Promise<Review[]> {
  await sleep();
  return db.reviews.filter((r) => r.stayId === stayId);
}

export async function addReview(
  stayId: string,
  rating: number,
  body: string,
): Promise<Review> {
  await sleep(350);
  const r: Review = {
    id: crypto.randomUUID(),
    stayId,
    rating,
    body,
    createdAt: new Date().toISOString(),
  };
  db.reviews.unshift(r);
  return r;
}

export async function listBookings(): Promise<Booking[]> {
  await sleep();
  return db.bookings;
}

export async function cancelBooking(bookingId: string) {
  await sleep(350);
  const b = db.bookings.find((x) => x.id === bookingId);
  if (!b) throw new Response('Booking not found', { status: 404 });
  b.status = 'canceled';
  return b;
}
