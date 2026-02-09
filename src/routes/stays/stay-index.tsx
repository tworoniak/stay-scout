import { useOutletContext } from 'react-router-dom';
import type { Stay } from '../../api/types';

export default function StayIndex() {
  const { stay } = useOutletContext<{ stay: Stay }>();

  return (
    <div className='rounded-xl border p-4'>
      <h2 className='font-semibold'>About this stay</h2>
      <p className='mt-2 opacity-80'>
        <span className='font-medium'>{stay.title}</span> in {stay.city} is $
        {stay.pricePerNight}/night.
      </p>
      <p className='mt-2 text-sm opacity-60'>
        This is the nested <code>index</code> route.
      </p>
    </div>
  );
}
