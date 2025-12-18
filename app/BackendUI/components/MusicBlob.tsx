"use client";

import React from "react";

type MusicBlobProps = {
  isPlaying: boolean;
};

const MusicBlob: React.FC<MusicBlobProps> = ({ isPlaying }) => {
  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      {/* Glowing blob */}
      <div
        className={`
          absolute inset-0 
          bg-linear-to-br from-fuchsia-500 via-purple-500 to-cyan-400 
          opacity-70 blur-2xl
          transition-all duration-300
          ${isPlaying ? "animate-blob" : ""}
        `}
      />

      {/* Inner circle / disc */}
      {/* <div className="relative w-24 h-24 rounded-full border border-white/30 bg-[#0A0A26] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/30" />
      </div> */}

      {/* Local keyframes for blob */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            border-radius: 60% 40% 65% 35%;
          }
          25% {
            transform: translate3d(6px, -10px, 0) scale(1.05);
            border-radius: 40% 60% 35% 65%;
          }
          50% {
            transform: translate3d(-8px, 8px, 0) scale(0.97);
            border-radius: 55% 45% 60% 40%;
          }
          75% {
            transform: translate3d(4px, -4px, 0) scale(1.03);
            border-radius: 45% 55% 40% 60%;
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            border-radius: 60% 40% 65% 35%;
          }
        }

        .animate-blob {
          animation: blob 2.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MusicBlob;
