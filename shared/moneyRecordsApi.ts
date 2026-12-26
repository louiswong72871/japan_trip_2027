// Shared logic for /api/money-records, used by the Vite dev/preview server
// (server/moneyRecordsVite.ts) and the Cloudflare Worker (worker/index.ts).
// Keep this file free of Node, DOM and Worker-only APIs.

export const MONEY_RECORDS_API_PATH = "/api/money-records";

export const MONEY_RECORD_DAY_IDS = [
  "arrive",
  "ginzan",
  "fox",
  "juhyo",
  "donto",
  "tokyo",
  "harry",
  "tokyo17",
  "depart",
] as const;

export type MoneyRecordDayId = (typeof MONEY_RECORD_DAY_IDS)[number];

export type SharedMoneyRecord = {
  id: string;
  dayId: MoneyRecordDayId;
  purpose: string;
  yen: number;
};

export type SharedMoneyStore = {
  version: 1;
  /** True once anything has been written (add, delete or migration). */
  initialized: boolean;
  records: SharedMoneyRecord[];
  /** User-created 出發準備 bring reminders (separate collection, /api/bring-items). */
  bringItems?: SharedBringItem[];
  /** True once any bring reminder has been written. Does not affect money "initialized". */
  bringInitialized?: boolean;
};

export type SharedBringItem = {
  id: string;
  label: string;
};

export type MoneyRecordsSnapshot = {
  initialized: boolean;
  records: SharedMoneyRecord[];
};

export const EMPTY_MONEY_STORE: SharedMoneyStore = {
  version: 1,
  initialized: false,
  records: [],
  bringItems: [],
  bringInitialized: false,
};

// Same bounds as parseYenAmount in src/data/moneyRecords.ts.
const MAX_YEN = 99_999_999;
const MAX_PURPOSE_LENGTH = 100;
const MAX_MIGRATE_RECORDS = 500;
const MAX_BODY_BYTES = 64 * 1024;
const RECORD_ID_PATTERN = /^money-[A-Za-z0-9_-]{1,64}$/;

export function isMoneyRecordDayId(value: unknown): value is MoneyRecordDayId {
  return (
    typeof value === "string" &&
    (MONEY_RECORD_DAY_IDS as readonly string[]).includes(value)
  );
}

export function isMoneyRecordId(value: unknown): value is string {
  return typeof value === "string" && RECORD_ID_PATTERN.test(value);
}

/** Mirrors parseYenAmount: digits only (commas, spaces, full-width digits allowed), 1..99,999,999. */
export function parseSharedYen(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1 && value <= MAX_YEN ? value : null;
  }
  if (typeof value !== "string") {
    return null;
  }
  const normalized = value
    .trim()
    .replace(/[，,\s]/g, "")
    .replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
  if (!/^[0-9]+$/.test(normalized)) {
    return null;
  }
  const yen = Number(normalized);
  return Number.isInteger(yen) && yen >= 1 && yen <= MAX_YEN ? yen : null;
}

export function parsePurpose(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const purpose = value.trim();
  if (purpose === "" || purpose.length > MAX_PURPOSE_LENGTH) {
    return null;
  }
  // Reject control characters.
  if (/[\u0000-\u001f\u007f]/.test(purpose)) {
    return null;
  }
  return purpose;
}

function newRecordId(): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `money-${Date.now().toString(36)}-${random}`;
}

function cleanRecord(value: unknown): SharedMoneyRecord | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const entry = value as Record<string, unknown>;
  const purpose = parsePurpose(entry.purpose);
  const yen = parseSharedYen(entry.yen);
  if (
    !isMoneyRecordId(entry.id) ||
    !isMoneyRecordDayId(entry.dayId) ||
    purpose == null ||
    yen == null
  ) {
    return null;
  }
  return { id: entry.id, dayId: entry.dayId, purpose, yen };
}

const BRING_ID_PATTERN = /^bring-[A-Za-z0-9_-]{1,64}$/;
const MAX_BRING_LABEL_LENGTH = 100;

export function isBringItemId(value: unknown): value is string {
  return typeof value === "string" && BRING_ID_PATTERN.test(value);
}

function cleanBringItem(value: unknown): SharedBringItem | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const entry = value as Record<string, unknown>;
  const label = parsePurpose(entry.label);
  if (!isBringItemId(entry.id) || label == null || label.length > MAX_BRING_LABEL_LENGTH) {
    return null;
  }
  return { id: entry.id, label };
}

export function cleanBringItems(value: unknown): SharedBringItem[] {
  const items: SharedBringItem[] = [];
  const seen = new Set<string>();
  if (Array.isArray(value)) {
    for (const entry of value) {
      const item = cleanBringItem(entry);
      if (item && !seen.has(item.id)) {
        seen.add(item.id);
        items.push(item);
      }
    }
  }
  return items;
}

/** Normalises whatever was persisted; unknown shapes become an empty, uninitialised store. */
export function normalizeMoneyStore(value: unknown): SharedMoneyStore {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_MONEY_STORE, records: [], bringItems: [] };
  }
  const raw = value as { initialized?: unknown; records?: unknown };
  const records: SharedMoneyRecord[] = [];
  const seen = new Set<string>();
  if (Array.isArray(raw.records)) {
    for (const entry of raw.records) {
      const record = cleanRecord(entry);
      if (record && !seen.has(record.id)) {
        seen.add(record.id);
        records.push(record);
      }
    }
  }
  const bringRaw = value as { bringItems?: unknown; bringInitialized?: unknown };
  const bringItems = cleanBringItems(bringRaw.bringItems);
  return {
    version: 1,
    initialized: raw.initialized === true || records.length > 0,
    records,
    bringItems,
    bringInitialized: bringRaw.bringInitialized === true || bringItems.length > 0,
  };
}

/** Money fields of a store, with the bring collection carried over unchanged. */
function withBring(store: SharedMoneyStore, next: SharedMoneyStore): SharedMoneyStore {
  return {
    ...next,
    bringItems: store.bringItems ?? [],
    bringInitialized: store.bringInitialized === true,
  };
}

export function snapshotOf(store: SharedMoneyStore): MoneyRecordsSnapshot {
  return { initialized: store.initialized, records: store.records };
}

type ApplyResult =
  | { ok: true; store: SharedMoneyStore; changed: boolean; status: number }
  | { ok: false; status: number; error: string };

/** Applies one add / delete / migrate operation to the store without replacing unrelated records. */
export function applyMoneyRecordsOp(store: SharedMoneyStore, body: unknown): ApplyResult {
  if (!body || typeof body !== "object") {
    return { ok: false, status: 400, error: "invalid body" };
  }
  const op = (body as { op?: unknown }).op;

  if (op === "add") {
    const input = body as { id?: unknown; dayId?: unknown; purpose?: unknown; yen?: unknown };
    if (!isMoneyRecordDayId(input.dayId)) {
      return { ok: false, status: 400, error: "invalid dayId" };
    }
    const purpose = parsePurpose(input.purpose);
    if (purpose == null) {
      return { ok: false, status: 400, error: "invalid purpose" };
    }
    const yen = parseSharedYen(input.yen);
    if (yen == null) {
      return { ok: false, status: 400, error: "invalid yen" };
    }
    if (input.id !== undefined && !isMoneyRecordId(input.id)) {
      return { ok: false, status: 400, error: "invalid id" };
    }
    const id = typeof input.id === "string" ? input.id : newRecordId();
    if (store.records.some((record) => record.id === id)) {
      // Same id re-sent (retry): keep the existing record.
      return { ok: true, store: { ...store, initialized: true }, changed: !store.initialized, status: 200 };
    }
    return {
      ok: true,
      store: withBring(store, {
        version: 1,
        initialized: true,
        records: [...store.records, { id, dayId: input.dayId, purpose, yen }],
      }),
      changed: true,
      status: 201,
    };
  }

  if (op === "delete") {
    const id = (body as { id?: unknown }).id;
    if (!isMoneyRecordId(id)) {
      return { ok: false, status: 400, error: "invalid id" };
    }
    const records = store.records.filter((record) => record.id !== id);
    return {
      ok: true,
      store: withBring(store, { version: 1, initialized: true, records }),
      changed: records.length !== store.records.length || !store.initialized,
      status: 200,
    };
  }

  if (op === "migrate") {
    const input = (body as { records?: unknown }).records;
    if (!Array.isArray(input) || input.length > MAX_MIGRATE_RECORDS) {
      return { ok: false, status: 400, error: "invalid records" };
    }
    // Only migrate old browser-only records into a store nobody has written yet.
    if (store.initialized || store.records.length > 0) {
      return { ok: true, store, changed: false, status: 200 };
    }
    const records: SharedMoneyRecord[] = [];
    const seen = new Set<string>();
    for (const entry of input) {
      const record = cleanRecord(entry);
      if (record && !seen.has(record.id)) {
        seen.add(record.id);
        records.push(record);
      }
    }
    if (records.length === 0) {
      return { ok: true, store, changed: false, status: 200 };
    }
    return {
      ok: true,
      store: withBring(store, { version: 1, initialized: true, records }),
      changed: true,
      status: 200,
    };
  }

  return { ok: false, status: 400, error: "unknown op" };
}

export interface MoneyRecordsBackend {
  read(): Promise<SharedMoneyStore>;
  /** Read, modify and persist atomically (serialised) and return the stored result. */
  update(mutate: (store: SharedMoneyStore) => SharedMoneyStore): Promise<SharedMoneyStore>;
}

function json(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

/** Handles GET (list) and POST (add / delete / migrate) for /api/money-records. */
export async function handleMoneyRecordsRequest(
  request: Request,
  backend: MoneyRecordsBackend | null,
): Promise<Response> {
  if (request.method !== "GET" && request.method !== "POST") {
    const response = json(405, { error: "method not allowed" });
    response.headers.set("allow", "GET, POST");
    return response;
  }
  if (!backend) {
    return json(503, { error: "shared storage not configured" });
  }

  if (request.method === "GET") {
    try {
      return json(200, snapshotOf(await backend.read()));
    } catch {
      return json(500, { error: "storage read failed" });
    }
  }

  if (!sameOrigin(request)) {
    return json(403, { error: "cross-origin request rejected" });
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(415, { error: "expected application/json" });
  }
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json(413, { error: "body too large" });
    }
    body = JSON.parse(text);
  } catch {
    return json(400, { error: "invalid json" });
  }

  let failure: { status: number; error: string } | null = null;
  let status = 200;
  try {
    const stored = await backend.update((store) => {
      const result = applyMoneyRecordsOp(store, body);
      if (!result.ok) {
        failure = { status: result.status, error: result.error };
        return store;
      }
      status = result.status;
      return result.changed ? result.store : store;
    });
    if (failure) {
      const f = failure as { status: number; error: string };
      return json(f.status, { error: f.error });
    }
    return json(status, snapshotOf(stored));
  } catch {
    return json(500, { error: "storage write failed" });
  }
}
