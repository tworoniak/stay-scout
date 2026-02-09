import { NavLink, Outlet, useLoaderData } from 'react-router-dom';
import type { Stay } from '../../api/types';

export default function StayLayout() {
  const { stay } = useLoaderData() as { stay: Stay };

  return (
    <div className='space-y-4'>
      <div className='rounded-xl border p-4'>
        <h1 className='text-xl font-semibold'>{stay.title}</h1>
        <p className='opacity-70'>
          {stay.city} · ${stay.pricePerNight}/night
        </p>

        <div className='mt-4 flex gap-3 text-sm'>
          <NavLink
            to=''
            end
            className={({ isActive }) =>
              isActive ? 'underline' : 'opacity-70'
            }
          >
            Overview
          </NavLink>

          <NavLink
            to='reviews'
            className={({ isActive }) =>
              isActive ? 'underline' : 'opacity-70'
            }
          >
            Reviews
          </NavLink>

          <NavLink
            to='availability'
            className={({ isActive }) =>
              isActive ? 'underline' : 'opacity-70'
            }
          >
            Availability
          </NavLink>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
