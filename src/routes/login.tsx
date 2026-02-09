import { Form, useSearchParams } from 'react-router-dom';

export default function Login() {
  const [params] = useSearchParams();
  const from = params.get('from') ?? '/';

  return (
    <div className='mx-auto max-w-md rounded-xl border p-4'>
      <h1 className='text-xl font-semibold'>Login</h1>

      <Form method='post' className='mt-4 space-y-3'>
        <input type='hidden' name='from' value={from} />

        <label className='block text-sm'>
          Name
          <input
            name='name'
            className='mt-1 w-full rounded-lg border px-3 py-2'
          />
        </label>

        <label className='block text-sm'>
          Role
          <select
            name='role'
            className='mt-1 w-full rounded-lg border px-3 py-2'
          >
            <option value='guest'>Guest</option>
            <option value='host'>Host</option>
          </select>
        </label>

        <button className='rounded-lg border px-3 py-2 text-sm'>
          Continue
        </button>
      </Form>

      <p className='mt-3 text-sm opacity-70'>
        Try role = <code>host</code> to access <code>/host</code>.
      </p>
    </div>
  );
}
