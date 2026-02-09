import { useLoaderData } from 'react-router-dom';

export default function HostListings() {
  const { listings } = useLoaderData() as {
    listings: Array<{ id: string; title: string }>;
  };

  return (
    <div className='rounded-xl border p-4'>
      <h1 className='text-xl font-semibold'>Your listings</h1>
      <div className='mt-3'>
        {listings.length === 0 ? (
          <p className='opacity-70'>No listings yet.</p>
        ) : (
          <ul className='list-disc pl-5'>
            {listings.map((l) => (
              <li key={l.id}>{l.title}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
