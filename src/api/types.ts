export type Role = 'guest' | 'host';

export type User = {
  id: string;
  name: string;
  role: Role;
};

export type Session = {
  user: User;
};

export type Stay = {
  id: string;
  title: string;
  city: string;
  pricePerNight: number;
  isFavorite?: boolean;
};

export type Review = {
  id: string;
  stayId: string;
  rating: number;
  body: string;
  createdAt: string;
};

export type Booking = {
  id: string;
  stayId: string;
  startDate: string;
  endDate: string;
  status: 'pending' | 'confirmed' | 'canceled';
};

export type RootLoaderData = { session: Session | null };
