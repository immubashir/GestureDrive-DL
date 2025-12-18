"use client";

import { useEffect, useRef, useState } from "react";
import cam from "@mediapipe/camera_utils";
import { useGesture } from "@/context/GestureContext";
import type { GestureType } from "../lib/gestureActions";

const BACKEND_URL = "http://localhost:8000/predict";

export default function GestureCameraWithBox() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  const { setGesture: setGlobalGesture } = useGesture();

  // Local UI gesture only
  const [gesture, setGesture] = useState("—");
  const [isSending, setIsSending] = useState(false);

  const bufferRef = useRef<string[]>([]);
  const BUFFER_SIZE = 5;

  // ------------------------------------------------------------
  // 1️⃣ Load MediaPipe Hands
  // ------------------------------------------------------------
  useEffect(() => {
    let hands: any = null;

    const injectScripts = () =>
      new Promise<void>((resolve) => {
        const script1 = document.createElement("script");
        const script2 = document.createElement("script");

        script1.src =
          "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js";
        script2.src =
          "https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js";

        script1.onload = () => document.body.appendChild(script2);
        script2.onload = () => resolve();

        document.body.appendChild(script1);
      });

    const initialize = async () => {
      await injectScripts();

      // @ts-ignore — Hands is global
      hands = new window.Hands({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6,
      });

      hands.onResults(onHandResults);
      startCamera(hands);
    };

    initialize();
  }, []);

  // ------------------------------------------------------------
  // 2️⃣ Start webcam / camera feed
  // ------------------------------------------------------------
  const startCamera = (hands: any) => {
    if (!videoRef.current) return;

    ctxRef.current = canvasRef.current?.getContext("2d") ?? null;

    const camera = new cam.Camera(videoRef.current, {
      onFrame: async () => {
        await hands.send({ image: videoRef.current });
      },
      width: 640,
      height: 480,
    });

    camera.start();
  };

  // ------------------------------------------------------------
  // 3️⃣ Handle hand results
  // ------------------------------------------------------------
  const onHandResults = (results: any) => {
    const ctx = ctxRef.current;
    const canvas = canvasRef.current;
    if (!ctx || !canvas) return;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw webcam feed
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks?.length > 0) {
      const lm = results.multiHandLandmarks[0];

      const xs = lm.map((p: any) => p.x * canvas.width);
      const ys = lm.map((p: any) => p.y * canvas.height);

      const minX = Math.max(Math.min(...xs) - 20, 0);
      const minY = Math.max(Math.min(...ys) - 20, 0);
      const maxX = Math.min(Math.max(...xs) + 20, canvas.width);
      const maxY = Math.min(Math.max(...ys) + 20, canvas.height);

      // Draw bounding box
      ctx.strokeStyle = "#00FFAA";
      ctx.lineWidth = 4;
      ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);

      ctx.fillStyle = "white";
      ctx.font = "20px sans-serif";
      ctx.fillText(`Gesture: ${gesture}`, minX, minY - 10);

      sendCropToBackend(minX, minY, maxX, maxY);
    }

    ctx.restore();
  };

  // ------------------------------------------------------------
  // 4️⃣ Crop → Send to backend
  // ------------------------------------------------------------
  const sendCropToBackend = (
    minX: number,
    minY: number,
    maxX: number,
    maxY: number
  ) => {
    if (isSending) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const cropCanvas = document.createElement("canvas");
    cropCanvas.width = 128;
    cropCanvas.height = 128;

    const cctx = cropCanvas.getContext("2d");
    if (!cctx) return;

    cctx.drawImage(
      canvas,
      minX,
      minY,
      maxX - minX,
      maxY - minY,
      0,
      0,
      128,
      128
    );

    setIsSending(true);

    cropCanvas.toBlob(async (blob) => {
      if (!blob) return setIsSending(false);

      const formData = new FormData();
      formData.append("file", blob, "frame.jpg");

      try {
        const res = await fetch(BACKEND_URL, {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Backend error");

        const data = await res.json();
        smoothGesture(data.gesture_smoothed);
      } catch (e) {
        console.error("Prediction error:", e);
      }

      setIsSending(false);
    }, "image/jpeg");
  };

  // ------------------------------------------------------------
  // 5️⃣ Majority vote smoothing + GLOBAL UPDATE
  // ------------------------------------------------------------
  const smoothGesture = (newGesture: string) => {
    if (!newGesture) return;

    const buf = bufferRef.current;
    buf.push(newGesture);
    if (buf.length > BUFFER_SIZE) buf.shift();

    const freq: Record<string, number> = {};
    for (const g of buf) {
      freq[g] = (freq[g] || 0) + 1;
    }

    const smoothed = Object.keys(freq).reduce((a, b) =>
      freq[a] > freq[b] ? a : b
    );

    // Local UI state
    setGesture(smoothed);

    // GLOBAL gesture state
    setGlobalGesture(smoothed as GestureType);
  };

  // ------------------------------------------------------------
  // UI
  // ------------------------------------------------------------
  return (
    <div className="flex flex-col items-center p-4">
      <video ref={videoRef} className="hidden" />

      <canvas
        ref={canvasRef}
        width={640}
        height={480}
        className="rounded-2xl shadow-xl"
      />

      <div className="mt-4 text-3xl font-black text-white">
        {gesture}
      </div>
    </div>
  );
}
