import React from 'react'
import MusicPlayer from './MusicPlayer'

const Music = () => {
  return (
    <div className=' h-full p-4 rounded-3xl overflow-hidden relative'>
      <div className='w-full h-20 absolute bg-fuchsia-400 animate-pulse translate-y-36 group-hover:translate-y transition-all duration-500 blur-3xl '/>
      <div className='relative z-10 h-full flex items-center justify-center'>
         <MusicPlayer/>
      </div>
    </div>
  )
}

export default Music