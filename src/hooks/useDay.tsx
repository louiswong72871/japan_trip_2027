import { createContext, useContext, type ReactNode } from "react";
import type { DayPage } from "../data/pages";

const DayContext = createContext<DayPage | null>(null);

export function DayProvider({
  day,
  children,
}: {
  day: DayPage;
  children: ReactNode;
}) {
  return <DayContext.Provider value={day}>{children}</DayContext.Provider>;
}

export function useDay() {
  const day = useContext(DayContext);
  if (!day) {
    throw new Error("useDay must be used within DayProvider");
  }
  return day;
}
