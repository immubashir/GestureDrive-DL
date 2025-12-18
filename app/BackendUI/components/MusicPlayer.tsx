"use client";

import { useRef, useState, useEffect } from "react";
import { tracks } from "../../musicData";
import MusicBlob from "./MusicBlob";
import { useGestureAction } from "@/app/hooks/useGestureAction";
import { useGesture } from "@/context/GestureContext";
import { useCall } from "@/context/CallContext";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const COOLDOWN = 300;
  const cooldownRef = useRef(false);
  const lastGestureRef = useRef("");

  const currentTrack = tracks[trackIndex];

  // Gesture + mode from global gesture system
  const { mode, isLike, isDislike, isFist, isPalm } = useGestureAction();
  const { setGesture } = useGesture();

  // Call mode actions
  const { answerCall, declineCall, muteCall, holdCall } = useCall();

  // Reset global gesture so it doesn't repeat
  const resetGesture = () => {
    setGesture("none");
    lastGestureRef.current = "";
  };

  // -----------------------------
  // AUDIO CONTROLS
  // -----------------------------
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();

    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const volumeUp = () => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.min(1, audioRef.current.volume + 0.1);
  };

  const volumeDown = () => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.1);
  };

  // ------------------------------------------------------------
  // 🔥 GESTURE CONTROL (MUSIC + CALL) + RESET
  // ------------------------------------------------------------
  useEffect(() => {
    const current = `${isLike}${isDislike}${isFist}${isPalm}`;

    if (current === lastGestureRef.current) return;
    lastGestureRef.current = current;

    if (cooldownRef.current) return;
    cooldownRef.current = true;
    setTimeout(() => (cooldownRef.current = false), COOLDOWN);

    // MUSIC MODE CONTROLS
    if (mode === "music") {
      if (isLike) {
        volumeUp();
        resetGesture();
      }
      if (isDislike) {
        volumeDown();
        resetGesture();
      }
      if (isFist) {
        togglePlay();
        resetGesture();
      }
      if (isPalm) {
        nextTrack();
        resetGesture();
      }
      return;
    }

    // CALL MODE CONTROLS
    if (mode === "call") {
      if (isLike) {
        answerCall();
        resetGesture();
      }
      if (isDislike) {
        declineCall();
        resetGesture();
      }
      if (isFist) {
        muteCall();
        resetGesture();
      }
      if (isPalm) {
        holdCall();
        resetGesture();
      }
      return;
    }
  }, [isLike, isDislike, isFist, isPalm, mode]);

  // ------------------------------------------------------------
  // Track switch reset logic
  // ------------------------------------------------------------
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.load();
    setCurrentTime(0);
    if (isPlaying) audioRef.current.play();
  }, [trackIndex]);

  // ------------------------------------------------------------
  // Progress bar / seek
  // ------------------------------------------------------------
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

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const newTime = Number(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (t: number) => {
    if (isNaN(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="rounded-xl text-white flex gap-2 items-center justify-center">

      <MusicBlob isPlaying={isPlaying} />

      <div className="flex flex-col items-start gap-2 min-w-[220px]">
        <h2 className="text-xl font-semibold">{currentTrack.title}</h2>
        <p className="text-sm text-gray-400">{currentTrack.artist}</p>
      </div>

      <audio ref={audioRef} src={currentTrack.src} preload="metadata" />

      <div className="w-full max-w-sm">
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

      <div className="flex items-center gap-6">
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
      </div>
    </div>
  );
}
