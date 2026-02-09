import { NavLink, Outlet } from 'react-router-dom';

export default function HostLayout() {
  return (
    <div className='grid gap-4 md:grid-cols-[220px_1fr]'>
      <aside className='rounded-xl border p-4'>
        <h2 className='font-semibold'>Host Portal</h2>
        <nav className='mt-3 flex flex-col gap-2 text-sm'>
          <NavLink
            to='/host'
            end
            className={({ isActive }) =>
              isActive ? 'underline' : 'opacity-70'
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to='/host/listings'
            className={({ isActive }) =>
              isActive ? 'underline' : 'opacity-70'
            }
          >
            Listings
          </NavLink>
        </nav>
      </aside>
      <section className='min-w-0'>
        <Outlet />
      </section>
    </div>
  );
}
