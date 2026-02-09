import { Link, NavLink, Outlet, useLoaderData } from 'react-router-dom';
import type { RootLoaderData } from '../api/types';

export default function RootLayout() {
  const { session } = useLoaderData() as RootLoaderData;

  return (
    <div className='min-h-screen'>
      <header className='border-b'>
        <div className='mx-auto flex max-w-5xl items-center justify-between p-4'>
          <Link to='/' className='font-semibold'>
            StayScout
          </Link>

          <nav className='flex items-center gap-4 text-sm'>
            <NavLink to='/stays'>Stays</NavLink>
            {session ? (
              <>
                <NavLink to='/trips'>Trips</NavLink>
                {session.user.role === 'host' && (
                  <NavLink to='/host'>Host</NavLink>
                )}
                <NavLink to='/logout'>Logout</NavLink>
              </>
            ) : (
              <NavLink to='/login'>Login</NavLink>
            )}
          </nav>
        </div>
      </header>

      <main className='mx-auto max-w-5xl p-4'>
        <Outlet />
      </main>
    </div>
  );
}
