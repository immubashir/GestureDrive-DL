'use client';
import React, { useRef, useEffect } from 'react';
import { useCamera } from '@/context/CameraContext';

const Camera = () => {
  const { isCameraOn, setIsCameraOn } = useCamera();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      console.error(err);
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  };

  useEffect(() => {
    if (isCameraOn) startCamera();
    else stopCamera();

    return () => stopCamera();
  }, [isCameraOn]);

  return (
    <div className="w-3/4 rounded-3xl p-4 bg-[#43485641] flex flex-col gap-4 relative">

      {/* Toggle */}
      <label className="flex items-center gap-3 cursor-pointer absolute z-10 left-8 top-8">
        <span className="text-white text-lg font-medium">
          Camera {isCameraOn ? 'On' : 'Off'}
        </span>

        <div
          onClick={() => setIsCameraOn(!isCameraOn)}
          className={`w-14 h-7 flex items-center rounded-full p-1 transition-all duration-300 ${
            isCameraOn ? 'bg-green-500' : 'bg-gray-500'
          }`}
        >
          <div
            className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${
              isCameraOn ? 'translate-x-7' : ''
            }`}
          />
        </div>
      </label>

      <div className="w-full h-[400px] rounded-3xl overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Camera;
