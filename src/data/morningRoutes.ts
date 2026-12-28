import type { DayId } from "./pages";
import type { AlternativeSlotLabel } from "./selectedOptions";

/** Fallback when no specific morning option is selected, matching PeriodTripTabs. */
const MAIN_TRIP_TAB = "__main__";

export type MorningRouteDef = {
  dayId: DayId;
  /** Period heading that should show this short direction. */
  slot: AlternativeSlotLabel;
  label: string;
  todoId: string;
  /** Alternative trip ids this label belongs to. Omit for the main option. */
  optionIds?: readonly string[];
};

/** Shared morning directions. Only routes with a different destination need an override. */
export const morningRoutes: readonly MorningRouteDef[] = [
  { dayId: "arrive", slot: "早上", label: "龍運 A41 往機場 T2", todoId: "route-arrive" },
  { dayId: "ginzan", slot: "早上", label: "仙山線往山寺", todoId: "route-ginzan" },
  {
    dayId: "ginzan",
    slot: "早上",
    label: "仙台輪王寺",
    todoId: "route-ginzan-rinno",
    optionIds: ["ginzan-morning-sendai-rinnoji"],
  },
  { dayId: "fox", slot: "早上", label: "仙石線至松島海岸", todoId: "route-donto" },
  { dayId: "juhyo", slot: "早上", label: "Z90 往蔵王温泉", todoId: "route-juhyo" },
  {
    dayId: "juhyo",
    slot: "早上",
    label: "東口 76番直達往蔵王温泉",
    todoId: "route-juhyo-direct",
    optionIds: ["juhyo-weather-east-direct"],
  },
  { dayId: "donto", slot: "早上", label: "新幹線往白石蔵王駅", todoId: "route-fox" },
  {
    dayId: "donto",
    slot: "早上",
    label: "Z90 往蔵王温泉",
    todoId: "route-juhyo",
    optionIds: ["donto-morning-juhyo"],
  },
  { dayId: "tokyo", slot: "早上", label: "仙台駅至東京駅", todoId: "route-tokyo" },
  { dayId: "harry", slot: "早上", label: "大山至豊島園", todoId: "route-harry" },
  { dayId: "tokyo17", slot: "早上", label: "大山至川越", todoId: "route-tokyo17" },
  {
    dayId: "tokyo17",
    slot: "早上",
    label: "由大山住宿出發至森林公園駅",
    todoId: "route-tokyo17-shinrin",
    optionIds: ["tokyo17-morning-shinrin"],
  },
  {
    dayId: "tokyo17",
    slot: "早上",
    label: "由大山住宿出發至旧古河庭園",
    todoId: "route-tokyo17-yanaka",
    optionIds: ["tokyo17-morning-yanaka"],
  },
  {
    dayId: "tokyo17",
    slot: "早上",
    label: "大山至東武日光（輪王寺）",
    todoId: "route-tokyo17-nikko",
    optionIds: ["tokyo17-morning-nikko-rinnoji"],
  },
  { dayId: "tokyo17", slot: "早上", label: "大山至豊島園", todoId: "route-tokyo17-studio", optionIds: ["tokyo17-morning-studio"] },
  { dayId: "depart", slot: "早上", label: "大山至浅草", todoId: "route-depart" },
  {
    dayId: "depart",
    slot: "早上",
    label: "由大山住宿出發，前往バスターミナル東京八重洲",
    todoId: "route-depart-outlet",
    optionIds: ["depart-morning-shisui-outlet"],
  },
];

function optionIdsFor(dayId: DayId, slot: AlternativeSlotLabel): string[] {
  return morningRoutes
    .filter((item) => item.dayId === dayId && item.slot === slot && item.optionIds)
    .flatMap((item) => [...(item.optionIds ?? [])]);
}

export function resolveMorningRoute(
  dayId: DayId,
  slot: AlternativeSlotLabel,
  savedId: string | null,
): MorningRouteDef | undefined {
  const candidates = morningRoutes.filter((item) => item.dayId === dayId && item.slot === slot);
  if (candidates.length === 0) {
    return undefined;
  }
  const optionIds = optionIdsFor(dayId, slot);
  const current =
    !savedId || savedId === MAIN_TRIP_TAB || !optionIds.includes(savedId)
      ? MAIN_TRIP_TAB
      : savedId;
  return (
    candidates.find((item) => item.optionIds?.includes(current)) ??
    candidates.find((item) => item.optionIds == null)
  );
}

export function isMorningRouteTodo(todoId: string): boolean {
  return morningRoutes.some((item) => item.todoId === todoId);
}
