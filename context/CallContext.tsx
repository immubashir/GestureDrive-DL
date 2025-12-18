"use client";

import { createContext, useContext, useState } from "react";
import { ModeType } from "../app/lib/gestureActions";

interface CallContextType {
  mode: ModeType;
  toggleMode: () => void;
  switchToMusic: () => void;
  switchToCall: () => void;

  answerCall: () => void;
  declineCall: () => void;
  muteCall: () => void;
  holdCall: () => void;
}

const CallContext = createContext<CallContextType | undefined>(undefined);

export const CallProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<ModeType>("music");

  const toggleMode = () => setMode((prev) => (prev === "music" ? "call" : "music"));
  const switchToMusic = () => setMode("music");
  const switchToCall = () => setMode("call");

  const answerCall = () => console.log("📞 Answering call…");
  const declineCall = () => console.log("❌ Declining call…");
  const muteCall = () => console.log("🔇 Muting call…");
  const holdCall = () => console.log("⏸ Holding call…");

  return (
    <CallContext.Provider
      value={{
        mode,
        toggleMode,
        switchToMusic,
        switchToCall,
        answerCall,
        declineCall,
        muteCall,
        holdCall,
      }}
    >
      {children}
    </CallContext.Provider>
  );
};

export const useCall = () => {
  const ctx = useContext(CallContext);
  if (!ctx) throw new Error("useCall must be inside <CallProvider>");
  return ctx;
};
