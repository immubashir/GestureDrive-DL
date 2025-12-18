import Image from 'next/image'
import React from 'react'
import MusicPlayer from './MusicPlayer'

const Music = () => {
  return (
    <div className='w-1/4 bg-[#43485642] rounded-3xl p-4 relative overflow-hidden flex items-center justify-center group'>
      <Image src={"blob-1.svg"} height={10} width={10} alt='blob1' className='h-full w-full absolute -bottom-40 -right-20 blur-[70px] transition-all duration-500 animate-pulse'></Image>
      <div className='z-10'>
        <MusicPlayer/>
      </div>
    </div>
  )
}

export default Music