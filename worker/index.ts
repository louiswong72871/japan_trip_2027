// Cloudflare Worker entry prepared for a later deploy (not deployed).
// Serves /api/money-records and /api/bring-items (bring reminders, same store) from a dedicated SQLite-backed Durable Object
// (binding SENDAI_2027_MONEY_RECORDS, class Sendai2027MoneyRecords) and passes
// everything else to the static assets (SPA) binding.
//
// Storage is isolated from other projects: Durable Object storage belongs to
// this Worker's own class. No R2 bucket and no KV namespace is bound or used.
import {
  EMPTY_MONEY_STORE,
  MONEY_RECORDS_API_PATH,
  handleMoneyRecordsRequest,
  normalizeMoneyStore,
  type SharedMoneyStore,
} from "../shared/moneyRecordsApi.ts";
import { BRING_ITEMS_API_PATH, handleBringItemsRequest } from "../shared/bringItemsApi.ts";

// Minimal structural types so the Worker typechecks without @cloudflare/workers-types.
type SqlCursorLike<T> = { toArray(): T[] };
type SqlStorageLike = {
  exec<T extends Record<string, unknown> = Record<string, unknown>>(
    query: string,
    ...bindings: unknown[]
  ): SqlCursorLike<T>;
};
type DurableObjectStateLike = { storage: { sql: SqlStorageLike } };
type DurableObjectStubLike = { fetch(request: Request): Promise<Response> };
type DurableObjectNamespaceLike = {
  idFromName(name: string): unknown;
  get(id: unknown): DurableObjectStubLike;
};

export type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** SQLite-backed Durable Object namespace declared in wrangler.jsonc. */
  SENDAI_2027_MONEY_RECORDS?: DurableObjectNamespaceLike;
};

function isBringItemsPath(pathname: string): boolean {
  return pathname === BRING_ITEMS_API_PATH || pathname === `${BRING_ITEMS_API_PATH}/`;
}

/** One object holds the whole trip ledger, so every device reads and writes the same store. */
const LEDGER_OBJECT_NAME = "sendai-2027-money-records";

/**
 * Durable Object that owns the shared money records.
 * The runtime serialises requests to a single object and SQLite writes are
 * strongly consistent, so concurrent adds/deletes cannot overwrite each other.
 * Classic (state, env) constructor, so no dependency on "cloudflare:workers".
 */
export class Sendai2027MoneyRecords {
  private readonly sql: SqlStorageLike;

  constructor(state: DurableObjectStateLike, _env: Env) {
    this.sql = state.storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS money_store (id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL)",
    );
  }

  private readStore(): SharedMoneyStore {
    const rows = this.sql.exec<{ payload: string }>("SELECT payload FROM money_store WHERE id = 1").toArray();
    if (rows.length === 0) {
      return { ...EMPTY_MONEY_STORE, records: [] };
    }
    try {
      return normalizeMoneyStore(JSON.parse(rows[0].payload));
    } catch {
      return { ...EMPTY_MONEY_STORE, records: [] };
    }
  }

  private writeStore(store: SharedMoneyStore) {
    this.sql.exec(
      "INSERT INTO money_store (id, payload) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload",
      JSON.stringify(store),
    );
  }

  // GET lists records; POST applies add / delete / migrate with the same
  // validation and same-origin write rules as the local preview.
  async fetch(request: Request): Promise<Response> {
    const sql = this;
    const handle = isBringItemsPath(new URL(request.url).pathname)
      ? handleBringItemsRequest
      : handleMoneyRecordsRequest;
    return handle(request, {
      async read() {
        return sql.readStore();
      },
      // No await between read and write: the read-modify-write cannot interleave.
      async update(mutate) {
        const current = sql.readStore();
        const next = mutate(current);
        if (next !== current) {
          sql.writeStore(next);
        }
        return next;
      },
    });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const isBring = isBringItemsPath(url.pathname);
    if (
      isBring ||
      url.pathname === MONEY_RECORDS_API_PATH ||
      url.pathname === `${MONEY_RECORDS_API_PATH}/`
    ) {
      const namespace = env.SENDAI_2027_MONEY_RECORDS;
      if (!namespace) {
        return isBring
          ? handleBringItemsRequest(request, null)
          : handleMoneyRecordsRequest(request, null);
      }
      const stub = namespace.get(namespace.idFromName(LEDGER_OBJECT_NAME));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
