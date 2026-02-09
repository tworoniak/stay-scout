import {
  isRouteErrorResponse,
  useRouteError,
  Link,
  useRevalidator,
} from 'react-router-dom';

export default function RouteErrorBoundary({
  title = 'Something went wrong',
}: {
  title?: string;
}) {
  const err = useRouteError();
  const revalidator = useRevalidator();

  let message = 'Please try again.';
  let status: number | undefined;

  if (isRouteErrorResponse(err)) {
    status = err.status;
    message = typeof err.data === 'string' ? err.data : err.statusText;
  } else if (err instanceof Error) {
    message = err.message;
  }

  return (
    <div className='rounded-xl border p-4'>
      <h1 className='text-lg font-semibold'>{title}</h1>
      {status && <p className='mt-1 text-sm opacity-70'>Status: {status}</p>}
      <p className='mt-2'>{message}</p>

      <div className='mt-4 flex gap-2'>
        <button
          className='rounded-lg border px-3 py-2 text-sm'
          onClick={() => revalidator.revalidate()}
          disabled={revalidator.state === 'loading'}
        >
          Try again
        </button>
        <Link className='rounded-lg border px-3 py-2 text-sm' to='/'>
          Home
        </Link>
      </div>
    </div>
  );
}
