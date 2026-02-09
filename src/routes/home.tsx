import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className='rounded-xl border p-4'>
      <h1 className='text-xl font-semibold'>StayScout</h1>
      <p className='mt-2 opacity-70'>
        Mini Airbnb built with React Router Data APIs.
      </p>
      <div className='mt-4 flex gap-2'>
        <Link className='rounded-lg border px-3 py-2 text-sm' to='/stays'>
          Browse stays
        </Link>
        <Link className='rounded-lg border px-3 py-2 text-sm' to='/login'>
          Login
        </Link>
      </div>
    </div>
  );
}
