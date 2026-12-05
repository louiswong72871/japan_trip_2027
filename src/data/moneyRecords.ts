import {
  dayMustPaySnapshot,
  planTotal,
  type MustPayAmount,
  type MustPayItem,
  type MustPayPlan,
  type SelectedTripLookup,
} from "./dayMustPay";
import { days, isDayId, type DayId } from "./pages";

export const MONEY_RECORDS_STORAGE_KEY = "sendai-2027-money-records";

export type UserMoneyRecord = {
  id: string;
  dayId: DayId;
  purpose: string;
  yen: number;
};

export type DayMoneyView = {
  dayId: DayId;
  plan: MustPayPlan | null;
  plannedItems: MustPayItem[];
  userRecords: UserMoneyRecord[];
  total: MustPayAmount | null;
  hasTba: boolean;
  isEmpty: boolean;
};

const MAX_YEN = 99_999_999;

export function isUserMoneyRecord(id: string): boolean {
  return id.startsWith("money-");
}

export function parseYenAmount(value: string | number): number | null {
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1 && value <= MAX_YEN ? value : null;
  }
  const normalized = value
    .trim()
    .replace(/[，,\s]/g, "")
    .replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
  if (!/^[0-9]+$/.test(normalized)) {
    return null;
  }
  const yen = Number(normalized);
  if (!Number.isInteger(yen) || yen < 1 || yen > MAX_YEN) {
    return null;
  }
  return yen;
}

export function userRecordItem(record: UserMoneyRecord): MustPayItem {
  return {
    purpose: record.purpose,
    amount: { kind: "yen", value: record.yen },
  };
}

export function recordsForDay(
  records: UserMoneyRecord[],
  dayId: DayId,
): UserMoneyRecord[] {
  return records.filter((record) => record.dayId === dayId);
}

export function withoutMoneyRecord(
  records: UserMoneyRecord[],
  id: string,
): UserMoneyRecord[] {
  if (!isUserMoneyRecord(id)) {
    return records;
  }
  return records.filter((record) => record.id !== id);
}

function totalWithTbaFlag(items: MustPayItem[]): {
  total: MustPayAmount | null;
  hasTba: boolean;
} {
  const hasTba = items.some((item) => item.amount.kind === "tba");
  let total = planTotal(items);
  if (total && hasTba) {
    total =
      total.kind === "yen"
        ? { ...total, approx: true }
        : total.kind === "range"
          ? { ...total, approx: true }
          : total;
  }
  return { total, hasTba };
}

export function dayMoneyView(
  dayId: DayId,
  lookup: SelectedTripLookup,
  records: UserMoneyRecord[],
): DayMoneyView {
  const planned = dayMustPaySnapshot(dayId, lookup);
  const userRecords = recordsForDay(records, dayId);
  const items = [...planned.items, ...userRecords.map(userRecordItem)];
  const { total, hasTba } = totalWithTbaFlag(items);
  return {
    dayId,
    plan: planned.plan,
    plannedItems: planned.items,
    userRecords,
    total,
    hasTba,
    isEmpty: items.length === 0,
  };
}

export function tripMoneyViews(
  lookup: SelectedTripLookup,
  records: UserMoneyRecord[],
): DayMoneyView[] {
  return days.map((day) => dayMoneyView(day.id, lookup, records));
}

export function tripMoneyTotal(views: DayMoneyView[]): {
  total: MustPayAmount | null;
  hasTba: boolean;
} {
  const items = views.flatMap((view) => [
    ...view.plannedItems,
    ...view.userRecords.map(userRecordItem),
  ]);
  return totalWithTbaFlag(items);
}

function isUserMoneyRecordEntry(value: unknown): value is UserMoneyRecord {
  if (!value || typeof value !== "object") {
    return false;
  }
  const entry = value as {
    id?: unknown;
    dayId?: unknown;
    purpose?: unknown;
    yen?: unknown;
  };
  return (
    typeof entry.id === "string" &&
    isUserMoneyRecord(entry.id) &&
    typeof entry.dayId === "string" &&
    isDayId(entry.dayId) &&
    typeof entry.purpose === "string" &&
    entry.purpose.trim() !== "" &&
    typeof entry.yen === "number" &&
    parseYenAmount(entry.yen) === entry.yen
  );
}

export function readMoneyRecords(): UserMoneyRecord[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(MONEY_RECORDS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const records: UserMoneyRecord[] = [];
    const seen = new Set<string>();
    for (const entry of parsed) {
      if (!isUserMoneyRecordEntry(entry) || seen.has(entry.id)) {
        continue;
      }
      seen.add(entry.id);
      records.push({
        id: entry.id,
        dayId: entry.dayId,
        purpose: entry.purpose.trim(),
        yen: entry.yen,
      });
    }
    return records;
  } catch {
    return [];
  }
}
