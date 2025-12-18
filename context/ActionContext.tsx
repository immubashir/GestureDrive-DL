"use client";

import { createContext, useContext } from "react";
import { useGestureAction } from "@/app/hooks/useGestureAction";

const ActionContext = createContext<any>(null);

export const ActionProvider = ({ children }: { children: React.ReactNode }) => {
  const actionData = useGestureAction();   // <-- pulls live gesture + mode
  return (
    <ActionContext.Provider value={actionData}>
      {children}
    </ActionContext.Provider>
  );
};

export const useAction = () => useContext(ActionContext);
