/** Maps a stable TimeList id to the selected departure id, or "" if cleared. */
export type SelectedTimesMap = Record<string, string>;

export const SELECTED_TIMES_STORAGE_KEY = "sendai-2027-selected-times";

export function readSelectedTimes(): SelectedTimesMap {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(SELECTED_TIMES_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const result: SelectedTimesMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string") {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}
