import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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

const MoneyRecordContext = createContext<MoneyRecordContextValue | null>(null);

export function MoneyRecordProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [focusDay, setFocusDay] = useState<DayId | null>(null);
  const [records, setRecords] = useState<UserMoneyRecord[]>(readMoneyRecords);

  useEffect(() => {
    try {
      window.localStorage.setItem(MONEY_RECORDS_STORAGE_KEY, JSON.stringify(records));
    } catch {
      /* ignore quota / private mode */
    }
  }, [records]);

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

  const addRecord = useCallback((dayId: DayId, purpose: string, yen: string | number) => {
    const label = purpose.trim();
    const amount = parseYenAmount(yen);
    if (label === "" || amount == null) {
      return false;
    }
    setRecords((current) => [
      ...current,
      { id: `money-${Date.now()}`, dayId, purpose: label, yen: amount },
    ]);
    return true;
  }, []);

  const removeRecord = useCallback((id: string) => {
    if (!isUserMoneyRecord(id)) {
      return;
    }
    setRecords((current) => withoutMoneyRecord(current, id));
  }, []);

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
