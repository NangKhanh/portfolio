import { createContext, useContext } from "react";

export const UiContext = createContext({ introDone: false });

export function useUi() {
  return useContext(UiContext);
}
