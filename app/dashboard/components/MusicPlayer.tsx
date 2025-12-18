"use client";

import { useRef, useState, useEffect } from "react";
import { tracks } from "../../musicData";
import MusicBlob from "../../BackendUI/components/MusicBlob";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = tracks[trackIndex];

  // Play / Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  // Next / Previous
  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  // When track changes, reset audio
  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.pause();
    audioRef.current.load();
    setCurrentTime(0);

    if (isPlaying) {
      audioRef.current.play();
    }
  }, [trackIndex]);

  // Time updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  // Seek
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const newTime = Number(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (t: number) => {
    if (isNaN(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="rounded-xl text-white flex flex-col gap-8 items-center justify-center">

      {/* Blob visual */}
      <div className="absolute bottom-0 right-0">
        <MusicBlob isPlaying={isPlaying} />
      </div>

      {/* Track Info */}
      <div className="flex flex-col items-start gap-2 min-w-[220px]">
        <h2 className="text-xl font-semibold">{currentTrack.title}</h2>
        <p className="text-sm text-gray-400">{currentTrack.artist}</p>
      </div>

      {/* Audio element */}
      <audio ref={audioRef} src={currentTrack.src} preload="metadata" />

      {/* Seek Bar + Time */}
      <div className="w-full max-w-md">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full accent-white cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">

        {/* Previous */}
        <button
          onClick={prevTrack}
          className="text-gray-300 hover:text-white transition"
        >
          <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 6h2v12H6zM16 6l-8.5 6L16 18z" />
          </svg>
        </button>

        {/* Play / Pause */}
        <button
          onClick={togglePlay}
          className="bg-white text-black p-4 rounded-full hover:bg-gray-200 transition"
        >
          {isPlaying ? (
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Next */}
        <button
          onClick={nextTrack}
          className="text-gray-300 hover:text-white transition"
        >
          <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 6h-2v12h2zM8 6l8.5 6L8 18z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
