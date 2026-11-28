import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  SELECTED_TIMES_STORAGE_KEY,
  readSelectedTimes,
  type SelectedTimesMap,
} from "../data/selectedTimes";

type SelectedTimesContextValue = {
  selectedId: (listId: string, defaultSelectedId?: string) => string | null;
  toggle: (listId: string, itemId: string, defaultSelectedId?: string) => void;
};

const SelectedTimesContext = createContext<SelectedTimesContextValue | null>(
  null,
);

function persist(map: SelectedTimesMap) {
  try {
    window.localStorage.setItem(SELECTED_TIMES_STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / private mode */
  }
}

export function SelectedTimesProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<SelectedTimesMap>(readSelectedTimes);

  const selectedId = useCallback(
    (listId: string, defaultSelectedId?: string) => {
      if (Object.prototype.hasOwnProperty.call(selected, listId)) {
        const value = selected[listId];
        return value === "" ? null : value;
      }
      return defaultSelectedId ?? null;
    },
    [selected],
  );

  const toggle = useCallback(
    (listId: string, itemId: string, defaultSelectedId?: string) => {
      setSelected((current) => {
        const has = Object.prototype.hasOwnProperty.call(current, listId);
        const effective = has
          ? current[listId] === ""
            ? null
            : current[listId]
          : (defaultSelectedId ?? null);
        const copy = { ...current };
        copy[listId] = effective === itemId ? "" : itemId;
        persist(copy);
        return copy;
      });
    },
    [],
  );

  const value = useMemo<SelectedTimesContextValue>(
    () => ({
      selectedId,
      toggle,
    }),
    [selectedId, toggle],
  );

  return createElement(SelectedTimesContext.Provider, { value }, children);
}

export function useSelectedTimes() {
  const value = useContext(SelectedTimesContext);
  if (!value) {
    throw new Error("useSelectedTimes must be used within SelectedTimesProvider");
  }
  return value;
}
