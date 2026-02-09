import {
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
} from 'react-router-dom';

export default function StayAvailability() {
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const nav = useNavigation();

  const submitting = nav.state === 'submitting';

  return (
    <div className='rounded-xl border p-4 space-y-4'>
      <h2 className='text-lg font-semibold'>Availability</h2>

      <p className='opacity-70 text-sm'>
        (Placeholder) This is where the booking calendar + date picker will go.
      </p>

      <Form method='post' className='space-y-3'>
        <label className='block text-sm'>
          Start Date
          <input
            name='startDate'
            type='date'
            className='mt-1 w-full rounded-lg border px-3 py-2'
          />
        </label>

        <label className='block text-sm'>
          End Date
          <input
            name='endDate'
            type='date'
            className='mt-1 w-full rounded-lg border px-3 py-2'
          />
        </label>

        <button
          disabled={submitting}
          className='rounded-lg border px-3 py-2 text-sm'
        >
          {submitting ? 'Booking…' : 'Book now'}
        </button>
      </Form>

      {actionData && (
        <pre className='rounded-lg border p-3 text-xs overflow-auto'>
          {JSON.stringify(actionData, null, 2)}
        </pre>
      )}

      {loaderData && (
        <pre className='rounded-lg border p-3 text-xs overflow-auto opacity-70'>
          {JSON.stringify(loaderData, null, 2)}
        </pre>
      )}
    </div>
  );
}
