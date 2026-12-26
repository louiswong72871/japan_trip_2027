import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Connect, Plugin } from "vite";
import {
  EMPTY_MONEY_STORE,
  MONEY_RECORDS_API_PATH,
  handleMoneyRecordsRequest,
  normalizeMoneyStore,
  type MoneyRecordsBackend,
  type SharedMoneyStore,
} from "../shared/moneyRecordsApi.ts";
import { BRING_ITEMS_API_PATH, handleBringItemsRequest } from "../shared/bringItemsApi.ts";

/** Shared money records and bring reminders for the local preview, kept outside dist so builds don't wipe them. */
export const MONEY_RECORDS_FILE = path.resolve(import.meta.dirname, "../.data/money-records.json");

function createFileBackend(file: string): MoneyRecordsBackend {
  let queue: Promise<unknown> = Promise.resolve();

  async function read(): Promise<SharedMoneyStore> {
    try {
      const text = await readFile(file, "utf8");
      return normalizeMoneyStore(JSON.parse(text));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return { ...EMPTY_MONEY_STORE, records: [] };
      }
      throw error;
    }
  }

  async function write(store: SharedMoneyStore) {
    await mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await writeFile(tmp, `${JSON.stringify(store, null, 2)}\n`, "utf8");
    await rename(tmp, file);
  }

  function update(mutate: (store: SharedMoneyStore) => SharedMoneyStore) {
    const run = queue.then(async () => {
      const current = await read();
      const next = mutate(current);
      if (next !== current) {
        await write(next);
      }
      return next;
    });
    queue = run.catch(() => undefined);
    return run;
  }

  return { read, update };
}

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > 128 * 1024) {
      throw new Error("body too large");
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function sendResponse(res: ServerResponse, response: Response) {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  res.end(await response.text());
}

function middleware(backend: MoneyRecordsBackend): Connect.NextHandleFunction {
  return (req, res, next) => {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "127.0.0.1"}`);
    const isMoney =
      url.pathname === MONEY_RECORDS_API_PATH || url.pathname === `${MONEY_RECORDS_API_PATH}/`;
    const isBring =
      url.pathname === BRING_ITEMS_API_PATH || url.pathname === `${BRING_ITEMS_API_PATH}/`;
    if (!isMoney && !isBring) {
      next();
      return;
    }
    void (async () => {
      try {
        const method = (req.method ?? "GET").toUpperCase();
        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (typeof value === "string") {
            headers.set(key, value);
          } else if (Array.isArray(value)) {
            headers.set(key, value.join(", "));
          }
        }
        const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);
        const request = new Request(url, { method, headers, body });
        const response = isBring
          ? await handleBringItemsRequest(request, backend)
          : await handleMoneyRecordsRequest(request, backend);
        await sendResponse(res, response);
      } catch {
        res.statusCode = 400;
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ error: "bad request" }));
      }
    })();
  };
}

export function moneyRecordsApiPlugin(file = MONEY_RECORDS_FILE): Plugin {
  const backend = createFileBackend(file);
  return {
    name: "money-records-api",
    configureServer(server) {
      server.middlewares.use(middleware(backend));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(backend));
    },
  };
}
