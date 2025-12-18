"use client";

import { useEffect, useRef, useState } from "react";

const BACKEND_URL = "http://localhost:8000/predict";

export default function GestureCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [gesture, setGesture] = useState<string>("—");
  const [isSending, setIsSending] = useState(false);
  const [streaming, setStreaming] = useState(false);

  // Buffer for smoothing predictions (like your notebook)
  const bufferRef = useRef<string[]>([]);
  const BUFFER_SIZE = 5;

  // ----------------------------
  // Start Webcam
  // ----------------------------
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480 },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStreaming(true);
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };

    startCamera();
  }, []);

  // ----------------------------
  // Periodically send frames
  // ----------------------------
  useEffect(() => {
    if (!streaming) return;

    const interval = setInterval(() => {
      sendFrameToBackend();
    }, 400); // every 0.4 sec

    return () => clearInterval(interval);
  }, [streaming]);

  // ----------------------------
  // Send frame to backend
  // ----------------------------
  const sendFrameToBackend = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    if (isSending) return; // avoid spamming backend

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Draw current webcam frame onto the canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    setIsSending(true);
    canvas.toBlob(async (blob) => {
      if (!blob) {
        setIsSending(false);
        return;
      }

      const formData = new FormData();
      formData.append("file", blob, "frame.jpg");

      try {
        const res = await fetch(BACKEND_URL, {
          method: "POST",
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          smoothGesture(data.gesture);
        }
      } catch (error) {
        console.error("Prediction error:", error);
      } finally {
        setIsSending(false);
      }
    }, "image/jpeg");
  };

  // ----------------------------
  // Smoothing logic (like notebook)
  // ----------------------------
  const smoothGesture = (g: string) => {
    const buf = bufferRef.current;
    buf.push(g);
    if (buf.length > BUFFER_SIZE) buf.shift();

    // Most frequent gesture in the buffer
    const smoothed = buf.sort(
      (a, b) =>
        buf.filter((v) => v === a).length -
        buf.filter((v) => v === b).length
    ).pop();

    setGesture(smoothed || g);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-[#1a1a2e] rounded-3xl">
      
      {/* VIDEO FEED */}
      <video
        ref={videoRef}
        autoPlay
        muted
        className="rounded-2xl shadow-lg w-[640px] h-[480px] object-cover"
      />

      {/* Hidden Canvas (for capturing frames) */}
      <canvas
        ref={canvasRef}
        width={128}
        height={128}
        className="hidden"
      />

      {/* Gesture Display */}
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2 text-white">Detected Gesture</h1>
        <div className="text-4xl font-black px-6 py-3 rounded-full bg-white text-black shadow-lg">
          {gesture}
        </div>
      </div>
    </div>
  );
}
