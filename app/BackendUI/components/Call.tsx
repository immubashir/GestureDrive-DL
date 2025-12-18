'use client';

import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { useCall } from '@/context/CallContext';
import { useGestureAction } from '@/app/hooks/useGestureAction';

interface CallProps {
  isVisible?: boolean;
}

const Call: React.FC<CallProps> = ({ isVisible = true }) => {
  if (!isVisible) return null;

  const [answered, setAnswered] = useState(false);
  const [declined, setDeclined] = useState(false);

  const [muted, setMuted] = useState(false);
  const [onHold, setOnHold] = useState(false);

  const { switchToMusic } = useCall();
  const { action, mode } = useGestureAction();

  // ------------------------------------------------------------
  // 🔥 Gesture → UI State (Answer / Decline / Mute / Hold)
  // ------------------------------------------------------------
  useEffect(() => {
    if (mode !== "call") return;

    console.log("CALL MODE ACTION:", action);

    if (action === "Answer") {
      setAnswered(true);
      setMuted(false);
      setOnHold(false);
    }

    if (action === "Decline") {
      setDeclined(true);
    }

    if (action === "Mute" && answered) {
      setMuted(true);
      setOnHold(false); // cannot be on hold while muted
    }

    if (action === "Hold" && answered) {
      setOnHold(true);
      setMuted(false);
    }
  }, [action, mode]);

  // ------------------------------------------------------------
  // 🔥 Declined → Switch back to music mode
  // ------------------------------------------------------------
  useEffect(() => {
    if (declined) {
      switchToMusic();
    }
  }, [declined, switchToMusic]);

  // ------------------------------------------------------------
  //  UI 1 — Incoming Call
  // ------------------------------------------------------------
  if (!answered && !declined) {
    return (
      <div className="h-full rounded-3xl flex items-center justify-between overflow-hidden">

        {/* Caller Info */}
        <div className="flex flex-col pl-6">
          <div className="text-lg text-gray-500 font-black">Calling</div>
          <div className="text-[96px] font-black -mt-8">SAMMY</div>
        </div>

        {/* Answer / Decline */}
        <div className="flex h-full items-center justify-between w-1/2">

          {/* ANSWER */}
          <div
            onClick={() => setAnswered(true)}
            className="relative w-full h-full cursor-pointer hover:opacity-90 transition"
          >
            <div className="absolute w-full flex items-center justify-center font-bold text-sm mt-2">
              Thumbs up to answer
            </div>

            <div className="h-full px-6 py-3 flex flex-col items-center justify-center relative overflow-hidden outfit-bold">
              <div className="bg-linear-to-b from-transparent to-green-500 h-full w-full absolute -bottom-2 animate-pulse" />
              <Image src="thumbsup.svg" height={20} width={20} alt="thumbsup" className="h-24 w-24 relative z-10" />
              <h1 className="z-10 relative text-5xl">ANSWER</h1>
            </div>
          </div>

          <div className="h-full w-0.5 border border-dashed" />

          {/* DECLINE */}
          <div
            onClick={() => setDeclined(true)}
            className="relative w-full h-full cursor-pointer hover:opacity-90 transition"
          >
            <div className="absolute w-full flex items-center justify-center font-bold text-sm mt-2">
              Thumbs down to decline
            </div>

            <div className="h-full px-6 py-3 flex flex-col items-center justify-center relative overflow-hidden outfit-bold">
              <div className="bg-linear-to-b from-transparent to-red-500 h-full w-full absolute animate-pulse" />
              <Image src="thumbsup.svg" height={20} width={20} alt="thumbsup" className="h-24 w-24 relative z-10 rotate-180" />
              <h1 className="z-10 relative text-5xl">DECLINE</h1>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ------------------------------------------------------------
  //  UI 2 — On Call
  // ------------------------------------------------------------
  if (answered && !declined) {
    return (
      <div className="h-full rounded-3xl flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-6">

          <div className="text-[48px] font-black">On Call with SAMMY</div>

          <div className="flex gap-6">

            {/* MUTE BUTTON */}
            <button
              className={`px-8 py-4 rounded-2xl text-white font-bold transition
                ${muted ? "bg-yellow-500 shadow-lg scale-105" : "bg-[#ffffff15] hover:bg-[#ffffff25]"}
              `}
            >
              {muted ? "Muted" : "Mute"}
            </button>

            {/* HOLD BUTTON */}
            <button
              className={`px-8 py-4 rounded-2xl text-white font-bold transition
                ${onHold ? "bg-blue-500 shadow-lg scale-105" : "bg-[#ffffff15] hover:bg-[#ffffff25]"}
              `}
            >
              {onHold ? "On Hold" : "Hold"}
            </button>

            {/* END CALL */}
            <button
              onClick={() => setDeclined(true)}
              className="px-8 py-4 bg-red-500 rounded-2xl text-white font-bold hover:bg-red-600 transition"
            >
              End Call
            </button>

          </div>

        </div>
      </div>
    );
  }

  return null;
};

export default Call;
