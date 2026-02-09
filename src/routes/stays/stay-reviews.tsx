import {
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
} from 'react-router-dom';
import type { Review } from '../../api/types';

export default function StayReviews() {
  const { reviews } = useLoaderData() as { reviews: Review[] };
  const actionData = useActionData() as
    | { fieldErrors?: Record<string, string[]> }
    | undefined;
  const nav = useNavigation();

  const submitting = nav.state === 'submitting';

  return (
    <div className='space-y-4'>
      <div className='rounded-xl border p-4'>
        <h2 className='font-semibold'>Add a review</h2>

        <Form method='post' className='mt-3 space-y-2'>
          <label className='block text-sm'>
            Rating (1–5)
            <input
              name='rating'
              type='number'
              min={1}
              max={5}
              className='mt-1 w-full rounded-lg border px-3 py-2'
            />
            {actionData?.fieldErrors?.rating?.[0] && (
              <p className='mt-1 text-sm text-red-600'>
                {actionData.fieldErrors.rating[0]}
              </p>
            )}
          </label>

          <label className='block text-sm'>
            Review
            <textarea
              name='body'
              className='mt-1 w-full rounded-lg border px-3 py-2'
              rows={3}
            />
            {actionData?.fieldErrors?.body?.[0] && (
              <p className='mt-1 text-sm text-red-600'>
                {actionData.fieldErrors.body[0]}
              </p>
            )}
          </label>

          <button
            className='rounded-lg border px-3 py-2 text-sm'
            disabled={submitting}
          >
            {submitting ? 'Posting…' : 'Post review'}
          </button>
        </Form>
      </div>

      <div className='rounded-xl border p-4'>
        <h2 className='font-semibold'>Reviews</h2>
        <div className='mt-3 space-y-3'>
          {reviews.length === 0 ? (
            <p className='opacity-70'>No reviews yet.</p>
          ) : (
            reviews.map((r) => (
              <div key={r.id} className='rounded-lg border p-3'>
                <div className='text-sm opacity-70'>
                  Rating: {r.rating} · {new Date(r.createdAt).toLocaleString()}
                </div>
                <p className='mt-1'>{r.body}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
