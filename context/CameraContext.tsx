'use client';

import { createContext, useContext, useState } from 'react';

type CameraContextType = {
  isCameraOn: boolean;
  setIsCameraOn: (value: boolean) => void;
};

const CameraContext = createContext<CameraContextType | null>(null);

export const CameraProvider = ({ children }: { children: React.ReactNode }) => {
  const [isCameraOn, setIsCameraOn] = useState(false);

  return (
    <CameraContext.Provider value={{ isCameraOn, setIsCameraOn }}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCamera = () => {
  const ctx = useContext(CameraContext);
  if (!ctx) throw new Error('useCamera must be used inside CameraProvider');
  return ctx;
};
