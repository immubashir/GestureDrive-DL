'use client';

import Image from 'next/image';
import React from 'react';
import { useCall } from '@/context/CallContext';
import { useGestureAction } from '@/app/hooks/useGestureAction';

const Action = () => {
  const { mode, toggleMode } = useCall();

  // ⬅️ NEW: Gesture + Action from your hook
  const { gesture, action } = useGestureAction();

  return (
    <div className='bg-[#43485641] w-1/4 rounded-3xl p-4 relative overflow-hidden'>

      <Image
        src={"blob-1.svg"}
        height={10}
        width={10}
        alt='blob1'
        className='h-full w-full absolute -bottom-40 -right-20 blur-[70px] animate-pulse z-10'
      />

      <div className='flex flex-col items-center justify-between h-full relative z-20'>
        
        {/* Mode Header */}
        <h1 className='font-bold text-4xl'>
          {mode === 'music' ? 'MUSIC' : 'CALL'}
        </h1>

        {/* Action Details */}
        <div className='flex flex-col items-center'>
          <h1 className='font-bold text-gray-400'>Action Performed</h1>
          <h1 className='font-black text-3xl'>{action}</h1>

          {/* Optional: show gesture for debugging */}
          <p className="text-gray-400 mt-1 text-sm">
            Gesture: {gesture}
          </p>
        </div>

        {/* Switch Mode Button */}
        <button
          onClick={toggleMode}
          className='text-black bg-white font-bold px-8 py-2 rounded-full hover:bg-gray-300 transition'
        >
          {mode === 'music' ? 'Switch to Call' : 'Switch to Music'}
        </button>
      </div>
    </div>
  );
};

export default Action;
