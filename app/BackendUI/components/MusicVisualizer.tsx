"use client";

import { useEffect, useRef } from "react";

export default function MusicVisualBar({
  audioRef,
}: {
  audioRef: React.RefObject<HTMLAudioElement | null>;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const dataRef = useRef<any>(null);

 useEffect(() => {
  if (!audioRef.current) return; // <-- PREVENTS NULL ERRORS

  const init = async () => {
    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    if (!audioRef.current) return; // double check
    const source = audioContext.createMediaElementSource(audioRef.current);

    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 64;

    source.connect(analyser);
    analyser.connect(audioContext.destination);

    dataRef.current = new Uint8Array(analyser.frequencyBinCount);

    animate();
  };

  init();
}, [audioRef]);


  const animate = () => {
    requestAnimationFrame(animate);

    const analyser = analyserRef.current;
    const data = dataRef.current;
    const bar = barRef.current;

    if (!analyser || !data || !bar) return;

    analyser.getByteFrequencyData(data);

    // Take bass energy
    const bass = data[1] ?? 0;

    // Scale between 0.5 and 3.0 (visible pulse)
    const scale = 0.5 + (bass / 255) * 2.5;

    bar.style.transform = `scaleY(${scale})`;
    bar.style.opacity = `${0.4 + bass / 255}`;
    bar.style.boxShadow = `0 0 ${15 + bass / 6}px rgba(255,255,255,0.7)`;
  };

  return (
    <div className="h-24 w-4 bg-white/80 rounded-full transition-all" ref={barRef}></div>
  );
}
