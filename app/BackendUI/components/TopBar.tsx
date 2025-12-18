'use client';

import React from 'react';
import { useCamera } from '@/context/CameraContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useCall } from '@/context/CallContext';

const TopBar = () => {
  const router = useRouter();
  const { isCameraOn } = useCamera();
  const { mode, toggleMode } = useCall();

  return (
    <div className="flex gap-2 w-full justify-between items-center mb-4">
      <div className="flex gap-2">

        <Link href="/" className="text-3xl font-black">Gesture Drive</Link>

        {/* Camera Status */}
        <div
          className={`
            flex items-center justify-center gap-3 rounded-full bg-[#7a7a7a15] overflow-hidden 
            transition-all duration-500
            ${isCameraOn ? 'px-8 py-1 w-auto' : 'scale-0 p-0 w-0'}
          `}
        >
          <div
            className={`
              h-4 w-4 rounded-full transition-colors duration-500 
              ${isCameraOn ? 'bg-green-500' : 'bg-red-500'}
            `}
          />

          <h1
            className={`
              text-md outfit-medium whitespace-nowrap 
              transition-all duration-300 
              ${isCameraOn ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}
            `}
          >
            Camera in use
          </h1>
        </div>

        {/* Gesture mode pill */}
        <div className="flex items-center justify-center gap-3 rounded-full px-8 py-1 bg-[#c3c3c336]">
          <Image src="WaveGesture.svg" height={20} width={20} alt="hand" />
          <h1 className="text-md outfit-medium">Static Gestures</h1>
        </div>

      </div>
      <div className='flex gap-5 items-center justify-center'>
        <div 
        onClick={toggleMode}
        className='text-md cursor-pointer bg-white text-black font-black px-8 py-2 rounded-full'>
          {mode === "music" ? "Switch to Call" : "Switch to Music"}
        </div>
        <button
          onClick={() => router.push('/dashboard')}
          className="px-8 py-2 bg-linear-to-br font-black from-[#46236D] to-blue-500/30 rounded-full text-md cursor-pointer hover:bg-cyan-500 transition-all duration-500"
        >
          Dashboard
        </button>
      </div>
    </div>
  );
};

export default TopBar;
