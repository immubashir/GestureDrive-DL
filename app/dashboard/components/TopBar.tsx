import React from 'react'
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const TopBar = () => {
  const router = useRouter();  
  return (
    <div className='flex gap-2 w-full justify-between items-center mb-4'>
        <div className='flex gap-2'>
            <Link href={"/"} className='text-3xl font-black'>Gesture Drive</Link>
            <div className='flex items-center justify-center gap-3 rounded-full px-8 py-1 bg-[#7a7a7a15] '>
                <div className='h-4 w-4 bg-green-500 rounded-full'/>
                <h1 className='text-md outfit-medium'>Camera in use</h1>
            </div>
            <div className='flex items-center justify-center gap-3 rounded-full px-8 py-1 bg-[#c3c3c336] '>
                <Image src="WaveGesture.svg" height={20} width={20} alt='hand'/>
                <h1 className='text-md outfit-medium'>Static Gestures</h1>
            </div>
        </div>
        <button
          onClick={() => router.push("/BackendUI")}
          className="px-8 py-2 bg-linear-to-br font-black from-[#46236D] to-blue-500/30 rounded-full text-md cursor-pointer hover:bg-cyan-500 transition-all duration-500"
        >
          Backend UI
        </button>
    </div>
  )
}

export default TopBar