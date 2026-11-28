import type { DayId } from "./pages";

export const SELECTED_OPTIONS_STORAGE_KEY = "sendai-2027-selected-options";

export type AlternativeSlotLabel = "早上" | "下午" | "晚上";

/** Maps `${dayId}:${slot}` to the selected alternative activity id. */
export type SelectedOptionsMap = Record<string, string>;

export function selectedOptionSlotKey(
  dayId: DayId,
  slot: AlternativeSlotLabel,
): string {
  return `${dayId}:${slot}`;
}

export function selectedVisitKey(dayId: DayId, attractionId: string): string {
  return `${dayId}:visit:${attractionId}`;
}

export function readSelectedOptions(): SelectedOptionsMap {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(SELECTED_OPTIONS_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const result: SelectedOptionsMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string" && value !== "") {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}
