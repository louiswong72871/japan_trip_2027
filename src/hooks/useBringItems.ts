import { useCallback, useEffect, useRef, useState } from "react";

export type BringItem = { id: string; label: string };

const BRING_ITEMS_API = "/api/bring-items";
/** Browser-only copy: cache of the shared list, and the fallback when the shared API is unavailable. */
export const BRING_ITEMS_STORAGE_KEY = "sendai-2027-bring-items";
const POLL_INTERVAL_MS = 4000;
const BRING_ID_PATTERN = /^bring-[A-Za-z0-9_-]{1,64}$/;

export function isBringItemId(id: string): boolean {
  return BRING_ID_PATTERN.test(id);
}

function cleanItems(value: unknown): BringItem[] {
  if (!Array.isArray(value)) {
    return [];
  }
  const items: BringItem[] = [];
  const seen = new Set<string>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const item = entry as { id?: unknown; label?: unknown };
    if (
      typeof item.id !== "string" ||
      !isBringItemId(item.id) ||
      typeof item.label !== "string" ||
      item.label.trim() === "" ||
      seen.has(item.id)
    ) {
      continue;
    }
    seen.add(item.id);
    items.push({ id: item.id, label: item.label.trim() });
  }
  return items;
}

function readLocalItems(): BringItem[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(BRING_ITEMS_STORAGE_KEY);
    return raw ? cleanItems(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

/** Returns the shared list, or null when the shared API is unavailable. */
async function fetchShared(init?: RequestInit): Promise<BringItem[] | null> {
  try {
    const response = await fetch(BRING_ITEMS_API, { cache: "no-store", ...init });
    if (!response.ok) {
      return null;
    }
    const type = response.headers.get("content-type") ?? "";
    if (!type.includes("application/json")) {
      return null;
    }
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !Array.isArray((data as { items?: unknown }).items)) {
      return null;
    }
    return cleanItems((data as { items: unknown }).items);
  } catch {
    return null;
  }
}

function postShared(body: unknown): Promise<BringItem[] | null> {
  return fetchShared({
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function newBringId(): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `bring-${Date.now()}-${random}`;
}

/** Shared, website-saved list of user-created bring reminders. */
export function useBringItems() {
  const [items, setItems] = useState<BringItem[]>(readLocalItems);
  const sharedMode = useRef(false);
  const pending = useRef(0);

  const cacheLocally = useCallback((next: BringItem[]) => {
    try {
      window.localStorage.setItem(BRING_ITEMS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota / private mode */
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const sync = async () => {
      if (pending.current > 0) {
        return;
      }
      const shared = await fetchShared();
      if (cancelled || pending.current > 0) {
        return;
      }
      if (!shared) {
        if (!sharedMode.current) {
          setItems(readLocalItems());
        }
        return;
      }
      sharedMode.current = true;
      setItems(shared);
      cacheLocally(shared);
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

  const settle = useCallback(
    (shared: BringItem[] | null) => {
      pending.current -= 1;
      if (shared) {
        sharedMode.current = true;
        setItems(shared);
        cacheLocally(shared);
      } else {
        // Shared API unavailable: keep it in this browser only.
        sharedMode.current = false;
        setItems((current) => {
          cacheLocally(current);
          return current;
        });
      }
    },
    [cacheLocally],
  );

  const addItem = useCallback(
    (label: string) => {
      const text = label.trim();
      if (text === "" || text.length > 100) {
        return false;
      }
      const item: BringItem = { id: newBringId(), label: text };
      setItems((current) => [...current, item]);
      pending.current += 1;
      void postShared({ op: "add", ...item }).then(settle);
      return true;
    },
    [settle],
  );

  const removeItem = useCallback(
    (id: string) => {
      if (!isBringItemId(id)) {
        return;
      }
      setItems((current) => current.filter((item) => item.id !== id));
      pending.current += 1;
      void postShared({ op: "delete", id }).then(settle);
    },
    [settle],
  );

  return { items, addItem, removeItem };
}
