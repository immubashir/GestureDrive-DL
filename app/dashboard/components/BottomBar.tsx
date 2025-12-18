import Image from 'next/image'
import React from 'react'

const BottomBar = () => {
  return (
    <div className='w-full bg-[#43485642] h-full rounded-3xl group relative overflow-hidden px-4 py-2'>
         {/* <Image src={"blob2.svg"} height={60} width={60} alt='blob1' className='h-full w-full absolute -right-96 blur-[38px] scale-0 translate-x-100 group-hover:translate-x-0 group-hover:scale-100 transition-all duration-500 z-0'/> */}
         <div className='w-full h-20 absolute bg-fuchsia-400 animate-pulse translate-y-16 group-hover:translate-y transition-all duration-500 blur-3xl '/>
         <div className='flex items-center justify-between gap-4 '>
          <div className='flex gap-5 z-10'>
              <div className='flex flex-col items-center justify-center'>
                <div><h1 className='text-2xl text-cyan-500 font-black'>68</h1></div>
                <div className='text-md font-normal'>Speed</div>
              </div>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='font-black text-2xl text-blue-500'>2.5<span className='text-xl font-extralight'>K</span></h1>
                <div className='text-md font-normal'>RPM</div>
              </div>
              <div className='flex flex-col items-center'>
                <h1 className='font-black text-2xl text-green-500'>58.4<span className='text-sm font-extralight'>mph</span></h1>
                <div className='text-md font-normal'>Avg Speed</div>
              </div>
          </div>
            <div className='flex  items-center justify-center'>
              <Image src="bolt.svg" alt='bolt' height={20} width={20}/>
              <div className='flex flex-col items-center justify-center'>
                <h1>285 mi</h1>
                <div className='relative'>
                  <div className='h-2 w-16 bg-green-500 absolute rounded-xl'/>
                  <div className='h-2 w-24 bg-gray-600/40 rounded-xl'/>
                </div>
              </div>
            </div>
         </div>
         
    </div>
  )
}

export default BottomBar