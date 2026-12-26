// Shared logic for /api/bring-items (user-created 出發準備 bring reminders).
// Stored as a separate collection inside the same trip store as the money records
// (.data/money-records.json locally, the Sendai2027MoneyRecords Durable Object when deployed).
// Money fields (initialized, records) are never modified here.

import {
  cleanBringItems,
  isBringItemId,
  parsePurpose,
  sameOrigin,
  type MoneyRecordsBackend,
  type SharedBringItem,
  type SharedMoneyStore,
} from "./moneyRecordsApi.ts";

export const BRING_ITEMS_API_PATH = "/api/bring-items";

export type BringItemsSnapshot = {
  items: SharedBringItem[];
};

const MAX_BODY_BYTES = 64 * 1024;
const MAX_BRING_ITEMS = 300;

function newBringId(): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `bring-${Date.now().toString(36)}-${random}`;
}

export function bringSnapshotOf(store: SharedMoneyStore): BringItemsSnapshot {
  return { items: cleanBringItems(store.bringItems) };
}

type ApplyResult =
  | { ok: true; store: SharedMoneyStore; changed: boolean; status: number }
  | { ok: false; status: number; error: string };

function withItems(
  store: SharedMoneyStore,
  bringItems: SharedBringItem[],
): SharedMoneyStore {
  return { ...store, bringItems, bringInitialized: true };
}

export function applyBringItemsOp(store: SharedMoneyStore, body: unknown): ApplyResult {
  if (!body || typeof body !== "object") {
    return { ok: false, status: 400, error: "invalid body" };
  }
  const op = (body as { op?: unknown }).op;
  const current = cleanBringItems(store.bringItems);

  if (op === "add") {
    const input = body as { id?: unknown; label?: unknown };
    const label = parsePurpose(input.label);
    if (label == null) {
      return { ok: false, status: 400, error: "invalid label" };
    }
    if (input.id !== undefined && !isBringItemId(input.id)) {
      return { ok: false, status: 400, error: "invalid id" };
    }
    const id = typeof input.id === "string" ? input.id : newBringId();
    if (current.some((item) => item.id === id)) {
      // Same id re-sent (retry): keep the existing item.
      return {
        ok: true,
        store: withItems(store, current),
        changed: store.bringInitialized !== true,
        status: 200,
      };
    }
    if (current.length >= MAX_BRING_ITEMS) {
      return { ok: false, status: 400, error: "too many items" };
    }
    return {
      ok: true,
      store: withItems(store, [...current, { id, label }]),
      changed: true,
      status: 201,
    };
  }

  if (op === "delete") {
    const id = (body as { id?: unknown }).id;
    if (!isBringItemId(id)) {
      return { ok: false, status: 400, error: "invalid id" };
    }
    const items = current.filter((item) => item.id !== id);
    return {
      ok: true,
      store: withItems(store, items),
      changed: items.length !== current.length || store.bringInitialized !== true,
      status: 200,
    };
  }

  return { ok: false, status: 400, error: "unknown op" };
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

/** Handles GET (list) and POST (add / delete) for /api/bring-items. Same rules as money records. */
export async function handleBringItemsRequest(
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
      return json(200, bringSnapshotOf(await backend.read()));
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
      const result = applyBringItemsOp(store, body);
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
    return json(status, bringSnapshotOf(stored));
  } catch {
    return json(500, { error: "storage write failed" });
  }
}
