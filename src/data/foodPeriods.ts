import type { DayId } from "./pages";

export const FOOD_PERIODS_STORAGE_KEY = "sendai-2027-food-periods";

export type FoodPeriodLabel = "早上" | "下午" | "晚上";

export const FOOD_PERIOD_LABELS: FoodPeriodLabel[] = ["早上", "下午", "晚上"];

/** Maps `${dayId}:${foodId}` to the periods chosen for that food. */
export type FoodPeriodsMap = Record<string, FoodPeriodLabel[]>;

export function foodPeriodKey(dayId: DayId, foodId: string): string {
  return `${dayId}:${foodId}`;
}

function isPeriodLabel(value: unknown): value is FoodPeriodLabel {
  return value === "早上" || value === "下午" || value === "晚上";
}

export function readFoodPeriods(): FoodPeriodsMap {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(FOOD_PERIODS_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const result: FoodPeriodsMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!Array.isArray(value)) {
        continue;
      }
      const periods = value.filter(isPeriodLabel);
      if (periods.length > 0) {
        result[key] = [...new Set(periods)];
      }
    }
    return result;
  } catch {
    return {};
  }
}
