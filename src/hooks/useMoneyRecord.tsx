import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { DayId } from "../data/pages";
import {
  MONEY_RECORDS_STORAGE_KEY,
  isUserMoneyRecord,
  parseYenAmount,
  readMoneyRecords,
  recordsForDay as recordsForDayFromList,
  withoutMoneyRecord,
  type UserMoneyRecord,
} from "../data/moneyRecords";
import { isDayId } from "../data/pages";

const MONEY_RECORDS_API = "/api/money-records";
/** Old browser-only records were already offered to the shared store once from this browser. */
const MONEY_RECORDS_MIGRATED_KEY = "sendai-2027-money-records-migrated";
const POLL_INTERVAL_MS = 4000;

type MoneyRecordContextValue = {
  open: boolean;
  focusDay: DayId | null;
  openTrip: () => void;
  openDay: (dayId: DayId) => void;
  close: () => void;
  records: UserMoneyRecord[];
  addRecord: (dayId: DayId, purpose: string, yen: string | number) => boolean;
  removeRecord: (id: string) => void;
  recordsForDay: (dayId: DayId) => UserMoneyRecord[];
};

type SharedSnapshot = { initialized: boolean; records: UserMoneyRecord[] };

const MoneyRecordContext = createContext<MoneyRecordContextValue | null>(null);

function cleanSharedRecords(value: unknown): UserMoneyRecord[] {
  if (!Array.isArray(value)) {
    return [];
  }
  const records: UserMoneyRecord[] = [];
  const seen = new Set<string>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const item = entry as { id?: unknown; dayId?: unknown; purpose?: unknown; yen?: unknown };
    if (
      typeof item.id !== "string" ||
      !isUserMoneyRecord(item.id) ||
      typeof item.dayId !== "string" ||
      !isDayId(item.dayId) ||
      typeof item.purpose !== "string" ||
      item.purpose.trim() === "" ||
      typeof item.yen !== "number" ||
      parseYenAmount(item.yen) !== item.yen ||
      seen.has(item.id)
    ) {
      continue;
    }
    seen.add(item.id);
    records.push({ id: item.id, dayId: item.dayId, purpose: item.purpose.trim(), yen: item.yen });
  }
  return records;
}

/** Returns the shared snapshot, or null when the shared API is unavailable. */
async function fetchShared(init?: RequestInit): Promise<SharedSnapshot | null> {
  try {
    const response = await fetch(MONEY_RECORDS_API, { cache: "no-store", ...init });
    if (!response.ok) {
      return null;
    }
    const type = response.headers.get("content-type") ?? "";
    if (!type.includes("application/json")) {
      return null;
    }
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !Array.isArray((data as { records?: unknown }).records)) {
      return null;
    }
    return {
      initialized: (data as { initialized?: unknown }).initialized === true,
      records: cleanSharedRecords((data as { records: unknown }).records),
    };
  } catch {
    return null;
  }
}

function postShared(body: unknown): Promise<SharedSnapshot | null> {
  return fetchShared({
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function newRecordId(): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `money-${Date.now()}-${random}`;
}

function migratedAlready(): boolean {
  try {
    return window.localStorage.getItem(MONEY_RECORDS_MIGRATED_KEY) === "1";
  } catch {
    return false;
  }
}

function markMigrated() {
  try {
    window.localStorage.setItem(MONEY_RECORDS_MIGRATED_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function MoneyRecordProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [focusDay, setFocusDay] = useState<DayId | null>(null);
  // Start from this browser's copy; replaced by the shared list once it loads.
  const [records, setRecords] = useState<UserMoneyRecord[]>(readMoneyRecords);
  const sharedMode = useRef(false);
  const pending = useRef(0);

  const cacheLocally = useCallback((next: UserMoneyRecord[]) => {
    try {
      window.localStorage.setItem(MONEY_RECORDS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota / private mode */
    }
  }, []);

  // Fallback only: while the shared API is unavailable, keep this browser's copy updated.
  useEffect(() => {
    if (!sharedMode.current) {
      cacheLocally(records);
    }
  }, [records, cacheLocally]);

  useEffect(() => {
    let cancelled = false;
    let firstLoad = true;

    const sync = async () => {
      if (pending.current > 0) {
        return;
      }
      const snapshot = await fetchShared();
      if (cancelled) {
        return;
      }
      if (!snapshot) {
        if (!sharedMode.current && firstLoad) {
          setRecords(readMoneyRecords());
        }
        firstLoad = false;
        return;
      }
      firstLoad = false;
      let next = snapshot;
      if (!snapshot.initialized && snapshot.records.length === 0 && !migratedAlready()) {
        const local = readMoneyRecords();
        markMigrated();
        if (local.length > 0) {
          pending.current += 1;
          const migrated = await postShared({ op: "migrate", records: local });
          pending.current -= 1;
          if (cancelled) {
            return;
          }
          if (migrated) {
            next = migrated;
          }
        }
      }
      sharedMode.current = true;
      setRecords(next.records);
      cacheLocally(next.records);
    };

    void sync();
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "hidden") {
        void sync();
      }
    }, POLL_INTERVAL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void sync();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [cacheLocally]);

  const openTrip = useCallback(() => {
    setFocusDay(null);
    setOpen(true);
  }, []);

  const openDay = useCallback((dayId: DayId) => {
    setFocusDay(dayId);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  const addRecord = useCallback(
    (dayId: DayId, purpose: string, yen: string | number) => {
      const label = purpose.trim();
      const amount = parseYenAmount(yen);
      if (label === "" || amount == null) {
        return false;
      }
      const record: UserMoneyRecord = { id: newRecordId(), dayId, purpose: label, yen: amount };
      setRecords((current) => [...current, record]);
      pending.current += 1;
      void postShared({ op: "add", ...record }).then((snapshot) => {
        pending.current -= 1;
        if (snapshot) {
          sharedMode.current = true;
          setRecords(snapshot.records);
          cacheLocally(snapshot.records);
        } else {
          // Shared API unavailable: keep it in this browser only.
          sharedMode.current = false;
          setRecords((current) => {
            cacheLocally(current);
            return current;
          });
        }
      });
      return true;
    },
    [cacheLocally],
  );

  const removeRecord = useCallback(
    (id: string) => {
      if (!isUserMoneyRecord(id)) {
        return;
      }
      setRecords((current) => withoutMoneyRecord(current, id));
      pending.current += 1;
      void postShared({ op: "delete", id }).then((snapshot) => {
        pending.current -= 1;
        if (snapshot) {
          sharedMode.current = true;
          setRecords(snapshot.records);
          cacheLocally(snapshot.records);
        } else {
          sharedMode.current = false;
          setRecords((current) => {
            cacheLocally(current);
            return current;
          });
        }
      });
    },
    [cacheLocally],
  );

  const recordsForDay = useCallback(
    (dayId: DayId) => recordsForDayFromList(records, dayId),
    [records],
  );

  const value = useMemo<MoneyRecordContextValue>(
    () => ({
      open,
      focusDay,
      openTrip,
      openDay,
      close,
      records,
      addRecord,
      removeRecord,
      recordsForDay,
    }),
    [open, focusDay, openTrip, openDay, close, records, addRecord, removeRecord, recordsForDay],
  );

  return <MoneyRecordContext.Provider value={value}>{children}</MoneyRecordContext.Provider>;
}

export function useMoneyRecord() {
  const value = useContext(MoneyRecordContext);
  if (!value) {
    throw new Error("useMoneyRecord must be used within MoneyRecordProvider");
  }
  return value;
}
