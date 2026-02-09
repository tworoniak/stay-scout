# StayScout 🏡

**Mini Airbnb clone built with React Router Data APIs**

StayScout is a modern React project designed to showcase **React Router v6+ Data APIs**, including loaders, actions, nested routes, optimistic UI patterns, and route-level error boundaries. It simulates a simplified Airbnb-style experience with stays, bookings, reviews, and a host portal.

This project is built as a **portfolio-grade frontend app** with clean routing architecture and local-first mock data that can later be swapped to a real backend (Supabase / Express / MongoDB, etc).

---

## 🚀 Features

### Guest Experience

- Browse available stays
- Search stays using query params (`?q=...`)
- View stay details with nested routes
- Add reviews using `actions`
- Booking placeholder flow
- View and cancel trips

### Host Portal

- Role-protected `/host` routes
- Host dashboard layout + sidebar
- Listings page (placeholder for CRUD features)

### React Router Data API Highlights

- ✅ `loader()` data fetching (no `useEffect` fetches)
- ✅ `action()` form submissions
- ✅ `useFetcher()` for optimistic UI interactions
- ✅ Nested routes using `<Outlet />`
- ✅ Route-level error boundaries (`errorElement`)
- ✅ Protected routes (auth + role-based access)

---

## 🧱 Tech Stack

- **React + TypeScript**
- **React Router DOM (Data APIs)**
- **TailwindCSS**
- **Zod** (validation inside actions)
- Local mock API layer (`src/api/client.ts`)

---

## 📁 Project Structure

```txt
src/
  app/
    router.tsx
    root.tsx
    root.loader.ts
    error-boundary.tsx
    auth.ts
  api/
    client.ts
    types.ts
  routes/
    home.tsx
    login.tsx
    login.action.ts
  stays/
    stays.tsx
    stays.loader.ts
    stays.action.ts
    stay-layout.tsx
    stay-layout.loader.ts
    stay-index.tsx
    stay-reviews.tsx
    stay-reviews.loader.ts
    stay-reviews.action.ts
    stay-availability.tsx
    stay-availability.loader.ts
    stay-availability.action.ts
  trips/
    trips.tsx
    trips.loader.ts
    trip-detail.tsx
    trip-detail.loader.ts
    trip-cancel.action.ts
  host/
    host-layout.tsx
    host.loader.ts
    host-index.tsx
    host-listings.tsx
    host-listings.loader.ts

  App.tsx
  main.tsx
  index.css
```
