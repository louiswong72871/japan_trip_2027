import type { DayId } from "./pages";

export type TodoItem = {
  id: string;
  text: string;
  done: boolean;
  days: DayId[];
};

export const TODO_STORAGE_KEY = "sendai-2027-todos";

export const REMOVED_TODO_IDS = [
  "hotel", "flights", "harry",
  "route-tokyo",
  "route-fox",
  "route-tokyo17",
  "route-tokyo17-shinrin",
  "route-tokyo17-yanaka",
  "route-tokyo17-nikko",
  "route-depart",
  "route-depart-outlet",
  "route-ginzan-rinno",
  "zenjiro13",
] as const;

const REMOVED_TODO_ID_SET = new Set<string>(REMOVED_TODO_IDS);

export function isRemovedTodo(id: string): boolean {
  return REMOVED_TODO_ID_SET.has(id);
}

export const TODO_DAYS_BY_ID: Record<string, DayId[]> = {
  kkday: ["ginzan"],
  bus11: ["ginzan"],
  fox: ["donto"],
  juhyo: ["juhyo"],
  gyutan: ["arrive"],
  seri: ["fox"],
  zenjiro13: ["juhyo"],
  oyster: ["fox"],
  donto: ["donto"],
  tokyo: ["tokyo"],
  shinkansen: ["tokyo"],
  teamlab: ["tokyo"],
  sky: ["harry"],
  sumo: ["tokyo17"],
  ghibli: ["tokyo17"],
  return: ["depart"],
  "route-arrive": ["arrive"],
  "route-ginzan": ["ginzan"],
  "route-ginzan-rinno": ["ginzan"],
  "route-fox": ["donto"],
  "route-juhyo": ["juhyo"],
  "route-juhyo-direct": ["juhyo"],
  "route-donto": ["fox"],
  "route-tokyo": ["tokyo"],
  "route-harry": ["harry"],
  "route-tokyo17": ["tokyo17"],
  "route-tokyo17-shinrin": ["tokyo17"],
  "route-tokyo17-yanaka": ["tokyo17"],
  "route-tokyo17-nikko": ["tokyo17"],
  "route-depart": ["depart"],
  "route-depart-outlet": ["depart"],
};

export function isUserCreatedTodo(id: string): boolean {
  return !(id in TODO_DAYS_BY_ID) && !isRemovedTodo(id);
}

export const initialTodos: TodoItem[] = [
  { id: "route-arrive", text: "05:35 轉的士（A41 未到）", done: false, days: TODO_DAYS_BY_ID["route-arrive"] },
  { id: "kkday", text: "下訂 1/11 KKday 183402", done: false, days: TODO_DAYS_BY_ID.kkday },
  { id: "bus11", text: "核對 1/11 高速巴士班次", done: false, days: TODO_DAYS_BY_ID.bus11 },
  { id: "route-ginzan", text: "查仙山線運行狀況", done: false, days: TODO_DAYS_BY_ID["route-ginzan"] },
  { id: "fox", text: "核對狐狸村巴士班次", done: false, days: TODO_DAYS_BY_ID.fox },
  { id: "juhyo", text: "確認樹冰來回交通（尚未安排）", done: false, days: TODO_DAYS_BY_ID.juhyo },
  { id: "route-juhyo", text: "查 Z90 有否停駛", done: false, days: TODO_DAYS_BY_ID["route-juhyo"] },
  { id: "route-juhyo-direct", text: "到東口 76 番出示預約資料", done: false, days: TODO_DAYS_BY_ID["route-juhyo-direct"] },
  { id: "gyutan", text: "味太助本店週日可能要排隊，預留等候時間", done: false, days: TODO_DAYS_BY_ID.gyutan },
  { id: "seri", text: "確認せり草庵訂位時間", done: false, days: TODO_DAYS_BY_ID.seri },
  { id: "oyster", text: "備妥松島 MATSU 11:00 訂位紀錄", done: false, days: TODO_DAYS_BY_ID.oyster },
  { id: "donto", text: "核對松焚祭時間及臨時交通", done: false, days: TODO_DAYS_BY_ID.donto },
  { id: "route-donto", text: "查仙石線運行狀況", done: false, days: TODO_DAYS_BY_ID["route-donto"] },
  {
    id: "tokyo",
    text: "向大山房東確認入住時間及行李寄存安排",
    done: false,
    days: TODO_DAYS_BY_ID.tokyo,
  },
  {
    id: "shinkansen",
    text: "確認はやぶさ16號指定席及電子車票",
    done: false,
    days: TODO_DAYS_BY_ID.shinkansen,
  },
  { id: "route-harry", text: "備妥影城電子門票", done: false, days: TODO_DAYS_BY_ID["route-harry"] },
  {
    id: "teamlab",
    text: "備妥 teamLab Planets 官網指定時段門票",
    done: false,
    days: TODO_DAYS_BY_ID.teamlab,
  },
  {
    id: "sky",
    text: "2027-01-02 00:00預購 1/16 傍晚 SHIBUYA SKY 日時指定券",
    done: false,
    days: TODO_DAYS_BY_ID.sky,
  },
  {
    id: "sumo",
    text: "若改 1/17 看初場所：先參加チケット大相撲先行抽選；一般発売 2026-12-05 10:00。日曆可選不等於有位",
    done: false,
    days: TODO_DAYS_BY_ID.sumo,
  },
  {
    id: "ghibli",
    text: "若已決定 1/17 去ジブリ：2026-12-10 10:00買 1 月入場（易瞬間售罄；無票不要當主線）",
    done: false,
    days: TODO_DAYS_BY_ID.ghibli,
  },
  {
    id: "return",
    text: "核對退房時間、行李寄取地點及成田車票",
    done: false,
    days: TODO_DAYS_BY_ID["return"],
  },
];

function isDayIdList(value: unknown): value is DayId[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (entry) =>
        typeof entry === "string" &&
        [
          "arrive",
          "ginzan",
          "fox",
          "juhyo",
          "donto",
          "tokyo",
          "harry",
          "tokyo17",
          "depart",
        ].includes(entry),
    )
  );
}

function withDays(item: TodoItem): TodoItem {
  if (item.days.length > 0) {
    return item;
  }
  return { ...item, days: TODO_DAYS_BY_ID[item.id] ?? [] };
}

export function readTodos(): TodoItem[] {
  if (typeof window === "undefined") {
    return initialTodos;
  }
  try {
    const raw = window.localStorage.getItem(TODO_STORAGE_KEY);
    if (!raw) {
      return initialTodos;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return initialTodos;
    }
    const items: TodoItem[] = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry === "object" &&
        "id" in entry &&
        "text" in entry &&
        "done" in entry
      ) {
        const item = entry as { id: unknown; text: unknown; done: unknown; days?: unknown };
        if (
          typeof item.id === "string" &&
          typeof item.text === "string" &&
          typeof item.done === "boolean" &&
          !isRemovedTodo(item.id)
        ) {
          const preset = initialTodos.find(todo => todo.id === item.id);
          if (preset) {
            items.push({ ...preset, done: item.done });
            continue;
          }
          items.push(
            withDays({
              id: item.id,
              text: item.text,
              done: item.done,
              days: isDayIdList(item.days) ? item.days : TODO_DAYS_BY_ID[item.id] ?? [],
            }),
          );
        }
      }
    }
    if (items.length === 0) {
      return initialTodos;
    }
    const storedIds = new Set(items.map((item) => item.id));
    const merged = [...items];
    for (const item of initialTodos) {
      if (!storedIds.has(item.id)) {
        merged.push(item);
      }
    }
    return merged;
  } catch {
    return initialTodos;
  }
}
