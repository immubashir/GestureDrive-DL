"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {motion} from "motion/react";

export default function HomePage() {
  const router = useRouter();

  return (
    <motion.main 
    animate = {{backgroundColor: "#0A0A26"}}
    transition={{duration: 2, delay: 0.6}}
    className=" flex flex-col items-center justify-center min-h-screen text-white px-4 bg-black">
      <motion.h1 
      initial = {{translateY: 150, scale: 0.8}}
      animate = {{translateY: 0, scale: 1}}
      transition = {{duration: 1, delay: 0.5, type: "spring", ease: "easeIn"}}
      className="text-[96px] orbitron-black font-bold">Gesture Drive</motion.h1>
      <motion.p 
      initial = {{opacity: 0}}
      animate = {{opacity: 1}}
      transition = {{duration: 1, delay: 1.5}}
      className="text-[32px] text-gray-300 outfit-light">
        The future of infotainment systems
      </motion.p>
      <motion.div 
      initial ={{opacity: 0}}
      animate = {{opacity: 1}}
      transition = {{duration: 1, delay: 2}}
      className=" flex flex-col items-center justify-center">
        <div className="absolute top-0 right-0">
          <Image src="/top-right.svg" alt="" height={400} width={400} className="relative" />
         <p className="outfit-light absolute bottom-[-2] right-30 text-[6px]">Gestures</p>
        </div>

        <Image src="/top-left.svg" alt="" height={400} width={400} className="absolute top-0 left-0" />
        <div className="flex flex-col items-center justify-center relative overflow-hidden">
          <div className={`w-full h-full absolute ease-in`}/>
          <Image src="/starline.svg" alt="" height={600} width={600} className="" />
          <Image src="/car.svg" alt="" height={550} width={900} className="" />
        </div>
        <div className="relative overflow-hidden text-lg p-0.5 rounded-2xl flex gap-2 items-center justify-center mt-4 group hover:scale-[1.02] transition-all duration-200">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex gap-2 z-10 bg-[#0A0A26] px-6 py-3 rounded-2xl outfit-regular hover:cursor-pointer"
            >
              Get Started <Image src="right-arrow.svg" alt="right arrow" height={40} width={20} className="invert"/>
          </button>
          <div className="rounded-xl bg-linear-to-r group-hover:animate-spin from-transparent to-white h-[200px] w-[200px] absolute">
          </div>
        </div>
      </motion.div>
    </motion.main>
  );
}
