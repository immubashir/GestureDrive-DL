"use client";

import { createContext, useContext, useState } from "react";
import { GestureAction } from "../app/lib/gestureActions";

type ModeType = "music" | "call";

interface ModeContextType {
  mode: ModeType;
  action: string;
  setMode: (m: ModeType) => void;
  updateActionFromGesture: (gesture: string) => void;
}

const ModeContext = createContext<ModeContextType>({
  mode: "music",
  action: "",
  setMode: () => {},
  updateActionFromGesture: () => {},
});

export const ModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<ModeType>("music");
  const [action, setAction] = useState<string>("");

  const updateActionFromGesture = (gesture: string) => {
    const mapped = gestureActions[mode][gesture] ?? "";
    setAction(mapped);
  };

  return (
    <ModeContext.Provider value={{ mode, setMode, action, updateActionFromGesture }}>
      {children}
    </ModeContext.Provider>
  );
};

export const useMode = () => useContext(ModeContext);
