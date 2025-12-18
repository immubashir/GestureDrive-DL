"use client";

import { useGesture } from "@/context/GestureContext";
import { useCall } from "@/context/CallContext";
import { gestureActions, GestureType, ModeType } from "../lib/gestureActions";
import { useEffect } from "react";

export const useGestureAction = () => {
  const { gesture, setGesture } = useGesture();
  const { mode } = useCall();

  const action = gestureActions[mode][gesture];

  // 🔥 Reset gesture whenever mode is switched
  useEffect(() => {
    setGesture("none");
  }, [mode]);

  return {
    gesture,
    mode,
    action,

    isLike: gesture === "like",
    isDislike: gesture === "dislike",
    isFist: gesture === "fist",
    isPalm: gesture === "palm",
  };
};
