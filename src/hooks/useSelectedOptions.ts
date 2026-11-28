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
  SELECTED_OPTIONS_STORAGE_KEY,
  readSelectedOptions,
  selectedOptionSlotKey,
  selectedVisitKey,
  type AlternativeSlotLabel,
  type SelectedOptionsMap,
} from "../data/selectedOptions";

type SelectedOptionsContextValue = {
  selectedId: (dayId: DayId, slot: AlternativeSlotLabel) => string | null;
  isSelected: (id: string, dayId: DayId, slot: AlternativeSlotLabel) => boolean;
  toggle: (id: string, dayId: DayId, slot: AlternativeSlotLabel) => void;
  select: (id: string, dayId: DayId, slot: AlternativeSlotLabel) => void;
  clearSlot: (dayId: DayId, slot: AlternativeSlotLabel) => void;
  selectedVisitId: (args: { dayId: DayId; attractionId: string }) => string | null;
  isVisitSelected: (args: {
    id: string;
    dayId: DayId;
    attractionId: string;
  }) => boolean;
  toggleVisit: (args: { id: string; dayId: DayId; attractionId: string }) => void;
  selectVisit: (args: { id: string; dayId: DayId; attractionId: string }) => void;
};

const SelectedOptionsContext = createContext<SelectedOptionsContextValue | null>(
  null,
);

function persist(map: SelectedOptionsMap) {
  try {
    window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / private mode */
  }
}

function toggleKey(current: SelectedOptionsMap, key: string, id: string): SelectedOptionsMap {
  const copy = { ...current };
  if (copy[key] === id) {
    delete copy[key];
  } else {
    copy[key] = id;
  }
  persist(copy);
  return copy;
}

function setKey(current: SelectedOptionsMap, key: string, id: string): SelectedOptionsMap {
  if (current[key] === id) {
    return current;
  }
  const copy = { ...current, [key]: id };
  persist(copy);
  return copy;
}

export function SelectedOptionsProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<SelectedOptionsMap>(readSelectedOptions);

  const toggle = useCallback((id: string, dayId: DayId, slot: AlternativeSlotLabel) => {
    setSelected((current) => toggleKey(current, selectedOptionSlotKey(dayId, slot), id));
  }, []);

  const select = useCallback((id: string, dayId: DayId, slot: AlternativeSlotLabel) => {
    setSelected((current) => setKey(current, selectedOptionSlotKey(dayId, slot), id));
  }, []);

  const clearSlot = useCallback((dayId: DayId, slot: AlternativeSlotLabel) => {
    setSelected((current) => {
      const key = selectedOptionSlotKey(dayId, slot);
      if (!(key in current)) {
        return current;
      }
      const copy = { ...current };
      delete copy[key];
      persist(copy);
      return copy;
    });
  }, []);

  const toggleVisit = useCallback(
    ({ id, dayId, attractionId }: { id: string; dayId: DayId; attractionId: string }) => {
      setSelected((current) => toggleKey(current, selectedVisitKey(dayId, attractionId), id));
    },
    [],
  );

  const selectVisit = useCallback(
    ({ id, dayId, attractionId }: { id: string; dayId: DayId; attractionId: string }) => {
      setSelected((current) => setKey(current, selectedVisitKey(dayId, attractionId), id));
    },
    [],
  );

  const value = useMemo<SelectedOptionsContextValue>(
    () => ({
      selectedId: (dayId, slot) => {
        return selected[selectedOptionSlotKey(dayId, slot)] ?? null;
      },
      isSelected: (id, dayId, slot) => {
        return selected[selectedOptionSlotKey(dayId, slot)] === id;
      },
      toggle,
      select,
      clearSlot,
      selectedVisitId: ({ dayId, attractionId }) => {
        return selected[selectedVisitKey(dayId, attractionId)] ?? null;
      },
      isVisitSelected: ({ id, dayId, attractionId }) => {
        return selected[selectedVisitKey(dayId, attractionId)] === id;
      },
      toggleVisit,
      selectVisit,
    }),
    [selected, toggle, select, clearSlot, toggleVisit, selectVisit],
  );

  return createElement(SelectedOptionsContext.Provider, { value }, children);
}

export function useSelectedOptions() {
  const value = useContext(SelectedOptionsContext);
  if (!value) {
    throw new Error("useSelectedOptions must be used within SelectedOptionsProvider");
  }
  return value;
}
