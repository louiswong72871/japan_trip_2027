import type { DayId } from "./pages";
import type { AlternativeSlotLabel } from "./selectedOptions";
import { isMorningRouteTodo, morningRoutes, resolveMorningRoute } from "./morningRoutes";

/** Same sentinel PeriodTripTabs uses when the main option is selected or a stale id is saved. */
export const MAIN_TRIP_TAB = "__main__";

export type TripVisibilityRule = {
  dayId: DayId;
  slot: AlternativeSlotLabel;
  /** All alternative (non-main) ids in this slot, used to fall back to 主線. */
  slotOptionIds: string[];
  /** Resolved tab ids that may show this todo, including MAIN_TRIP_TAB when the main option applies. */
  showWhen: string[];
};

export type TodoDayVisibility =
  | { kind: "never-day" }
  | { kind: "when-trip"; rules: TripVisibilityRule[] };

/**
 * Explicit visibility for 紀錄 todos that must not sit at day top
 * unless the matching option / visit mode is selected (or never on the day page).
 * Todos omitted from this map stay visible whenever item.days includes the day.
 */
export const TODO_DAY_VISIBILITY: Record<string, TodoDayVisibility> = {
  sumo: { kind: "never-day" },
  ghibli: { kind: "never-day" },
  kkday: { kind: "never-day" },
  bus11: { kind: "never-day" },
  teamlab: {
    kind: "when-trip",
    rules: [
      {
        dayId: "tokyo",
        slot: "下午",
        slotOptionIds: [
          "tokyo-afternoon-luggage-teamlab",
          "tokyo-afternoon-kitte-garden",
          "tokyo-afternoon-teamlab-17",
        ],
        showWhen: [
          MAIN_TRIP_TAB,
          "tokyo-afternoon-luggage-teamlab",
          "tokyo-afternoon-teamlab-17",
        ],
      },
      {
        dayId: "tokyo17",
        slot: "下午",
        slotOptionIds: ["tokyo17-afternoon-kurazato", "tokyo17-afternoon-teamlab"],
        showWhen: ["tokyo17-afternoon-teamlab"],
      },
    ],
  },
  sky: {
    kind: "when-trip",
    rules: [
      {
        dayId: "harry",
        slot: "晚上",
        slotOptionIds: ["harry-evening-marunouchi"],
        showWhen: [MAIN_TRIP_TAB],
      },
      {
        dayId: "tokyo17",
        slot: "晚上",
        slotOptionIds: ["tokyo17-evening-marunouchi", "tokyo17-evening-shibuya-sky"],
        showWhen: ["tokyo17-evening-shibuya-sky"],
      },
    ],
  },
  return: {
    kind: "when-trip",
    rules: [
      {
        dayId: "depart",
        slot: "早上",
        slotOptionIds: ["depart-morning-shisui-outlet"],
        showWhen: [MAIN_TRIP_TAB],
      },
    ],
  },
  juhyo: {
    kind: "when-trip",
    rules: [
      {
        dayId: "juhyo",
        slot: "早上",
        slotOptionIds: ["juhyo-weather-onsen-town"],
        showWhen: [MAIN_TRIP_TAB],
      },
    ],
  },
};

export function resolveTripTab(savedId: string | null, slotOptionIds: string[]): string {
  if (!savedId || savedId === MAIN_TRIP_TAB || !slotOptionIds.includes(savedId)) {
    return MAIN_TRIP_TAB;
  }
  return savedId;
}

export function isTodoVisibleOnDay(
  item: { id: string },
  dayId: DayId,
  selectedId: (day: DayId, slot: AlternativeSlotLabel) => string | null,
): boolean {
  if (isMorningRouteTodo(item.id)) {
    const def = morningRoutes.find((entry) => entry.todoId === item.id);
    if (!def || def.dayId !== dayId) {
      return false;
    }
    return resolveMorningRoute(dayId, def.slot, selectedId(dayId, def.slot))?.todoId === item.id;
  }
  const rule = TODO_DAY_VISIBILITY[item.id];
  if (!rule) {
    return true;
  }
  if (rule.kind === "never-day") {
    return false;
  }
  const match = rule.rules.find((entry) => entry.dayId === dayId);
  if (!match) {
    return false;
  }
  const current = resolveTripTab(selectedId(dayId, match.slot), match.slotOptionIds);
  return match.showWhen.includes(current);
}
