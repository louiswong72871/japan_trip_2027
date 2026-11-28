import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DayId } from "../data/pages";
import {
  FOOD_PERIODS_STORAGE_KEY,
  foodPeriodKey,
  readFoodPeriods,
  type FoodPeriodLabel,
  type FoodPeriodsMap,
} from "../data/foodPeriods";

type FoodPeriodsContextValue = {
  periodsFor: (foodId: string, dayId: DayId) => FoodPeriodLabel[];
  isSelected: (foodId: string, dayId: DayId, period: FoodPeriodLabel) => boolean;
  toggle: (foodId: string, dayId: DayId, period: FoodPeriodLabel) => void;
};

const FoodPeriodsContext = createContext<FoodPeriodsContextValue | null>(null);

function persist(map: FoodPeriodsMap) {
  try {
    window.localStorage.setItem(FOOD_PERIODS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / private mode */
  }
}

export function FoodPeriodsProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<FoodPeriodsMap>(readFoodPeriods);

  const toggle = useCallback((foodId: string, dayId: DayId, period: FoodPeriodLabel) => {
    setSelected((current) => {
      const key = foodPeriodKey(dayId, foodId);
      const existing = current[key] ?? [];
      const next = existing.includes(period)
        ? existing.filter((item) => item !== period)
        : [...existing, period];
      const copy = { ...current };
      if (next.length === 0) {
        delete copy[key];
      } else {
        copy[key] = next;
      }
      persist(copy);
      return copy;
    });
  }, []);

  const value = useMemo<FoodPeriodsContextValue>(
    () => ({
      periodsFor: (foodId, dayId) => selected[foodPeriodKey(dayId, foodId)] ?? [],
      isSelected: (foodId, dayId, period) => {
        return (selected[foodPeriodKey(dayId, foodId)] ?? []).includes(period);
      },
      toggle,
    }),
    [selected, toggle],
  );

  return createElement(FoodPeriodsContext.Provider, { value }, children);
}

export function useFoodPeriods() {
  const value = useContext(FoodPeriodsContext);
  if (!value) {
    throw new Error("useFoodPeriods must be used within FoodPeriodsProvider");
  }
  return value;
}
