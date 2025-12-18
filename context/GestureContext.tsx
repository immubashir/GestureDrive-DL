"use client";

import { createContext, useContext, useState } from "react";
import type { GestureType } from "../app/lib/gestureActions";

interface GestureContextType {
  gesture: GestureType;
  setGesture: (g: GestureType) => void;
}

const GestureContext = createContext<GestureContextType | null>(null);

export const GestureProvider = ({ children }: { children: React.ReactNode }) => {
  const [gesture, setGesture] = useState<GestureType>("none");

  return (
    <GestureContext.Provider value={{ gesture, setGesture }}>
      {children}
    </GestureContext.Provider>
  );
};

export const useGesture = () => {
  const context = useContext(GestureContext);
  if (!context) {
    throw new Error("useGesture must be used inside a GestureProvider");
  }
  return context;
};
