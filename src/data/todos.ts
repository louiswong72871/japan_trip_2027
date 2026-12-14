import type { DayId } from "./pages";

export type TodoItem = {
  id: string;
  text: string;
  done: boolean;
  days: DayId[];
};

export const TODO_STORAGE_KEY = "sendai-2027-todos";

export const REMOVED_TODO_IDS = ["hotel", "flights"] as const;

const REMOVED_TODO_ID_SET = new Set<string>(REMOVED_TODO_IDS);

export function isRemovedTodo(id: string): boolean {
  return REMOVED_TODO_ID_SET.has(id);
}

export const TODO_DAYS_BY_ID: Record<string, DayId[]> = {
  kkday: ["ginzan"],
  bus11: ["ginzan"],
  fox: ["fox"],
  juhyo: ["juhyo"],
  gyutan: ["arrive"],
  seri: ["fox"],
  zenjiro13: ["juhyo"],
  oyster: ["donto"],
  donto: ["donto"],
  tokyo: ["tokyo", "depart"],
  shinkansen: ["tokyo"],
  harry: ["harry"],
  teamlab: ["tokyo"],
  sky: ["harry"],
  sumo: ["tokyo17"],
  ghibli: ["tokyo17"],
  return: ["depart"],
  "route-arrive": ["arrive"],
  "route-ginzan": ["ginzan"],
  "route-ginzan-rinno": ["ginzan"],
  "route-fox": ["fox"],
  "route-fox-tohoku": ["fox"],
  "route-juhyo": ["juhyo"],
  "route-juhyo-direct": ["juhyo"],
  "route-donto": ["donto"],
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
  { id: "route-arrive", text: "龍運 A41 往機場 T2", done: false, days: TODO_DAYS_BY_ID["route-arrive"] },
  { id: "kkday", text: "下訂 1/11 KKday 183402", done: false, days: TODO_DAYS_BY_ID.kkday },
  { id: "bus11", text: "出發前再對 1/11 高速巴士時刻", done: false, days: TODO_DAYS_BY_ID.bus11 },
  { id: "route-ginzan", text: "仙山線往山寺", done: false, days: TODO_DAYS_BY_ID["route-ginzan"] },
  { id: "route-ginzan-rinno", text: "仙台輪王寺", done: false, days: TODO_DAYS_BY_ID["route-ginzan-rinno"] },
  { id: "fox", text: "1/12 狐狸村主線已按現行表寫入，出發前再對 2027年1月時刻", done: false, days: TODO_DAYS_BY_ID.fox },
  { id: "route-fox", text: "新幹線往白石蔵王駅", done: false, days: TODO_DAYS_BY_ID["route-fox"] },
  { id: "route-fox-tohoku", text: "東北本線往白石駅", done: false, days: TODO_DAYS_BY_ID["route-fox-tohoku"] },
  { id: "juhyo", text: "樹冰定於 1/13 日間自行，交通尚未安排", done: false, days: TODO_DAYS_BY_ID.juhyo },
  { id: "route-juhyo", text: "Z90 往蔵王温泉", done: false, days: TODO_DAYS_BY_ID["route-juhyo"] },
  { id: "route-juhyo-direct", text: "東口 76番直達往蔵王温泉", done: false, days: TODO_DAYS_BY_ID["route-juhyo-direct"] },
  { id: "gyutan", text: "1/10 晚 味太助本店：週日可能須排隊", done: false, days: TODO_DAYS_BY_ID.gyutan },
  { id: "seri", text: "1/12 晚 せり草庵：合鴨仙台せり鍋", done: false, days: TODO_DAYS_BY_ID.seri },
  { id: "zenjiro13", text: "1/13 晚 たんや善治郎駅前本店：牛舌", done: false, days: TODO_DAYS_BY_ID.zenjiro13 },
  { id: "oyster", text: "1/14 上午松島吃蠔：出發前致電確認こうは當日有開", done: false, days: TODO_DAYS_BY_ID.oyster },
  { id: "donto", text: "1/14 松焚祭時刻與臨時交通再對", done: false, days: TODO_DAYS_BY_ID.donto },
  { id: "route-donto", text: "仙石線至松島海岸", done: false, days: TODO_DAYS_BY_ID["route-donto"] },
  {
    id: "tokyo",
    text: "東京住宿已記入（大山駅南口 Airbnb）；電郵尚未找到訂房確認，出發前再對入住時段",
    done: false,
    days: TODO_DAYS_BY_ID.tokyo,
  },
  {
    id: "shinkansen",
    text: "2026-12-15 10:00（日本時間）買 1/15 はやぶさ指定席 e票",
    done: false,
    days: TODO_DAYS_BY_ID.shinkansen,
  },
  { id: "route-tokyo", text: "仙台駅至東京駅", done: false, days: TODO_DAYS_BY_ID["route-tokyo"] },
  { id: "harry", text: "下訂 1/16 或 1/17 上午官方 Standard 哈利波特票", done: false, days: TODO_DAYS_BY_ID.harry },
  { id: "route-harry", text: "大山至豊島園", done: false, days: TODO_DAYS_BY_ID["route-harry"] },
  {
    id: "teamlab",
    text: "預購 1/15 下午 teamLab Planets 官網日時票（改期則改 1/17）",
    done: false,
    days: TODO_DAYS_BY_ID.teamlab,
  },
  {
    id: "sky",
    text: "2027-01-02 00:00（日本時間）預購 1/16 傍晚 SHIBUYA SKY 日時指定券",
    done: false,
    days: TODO_DAYS_BY_ID.sky,
  },
  {
    id: "sumo",
    text: "若改 1/17 看初場所：先參加チケット大相撲先行抽選；一般発売 2026-12-05 10:00（日本時間）。日曆可選不等於有位",
    done: false,
    days: TODO_DAYS_BY_ID.sumo,
  },
  {
    id: "ghibli",
    text: "若已決定 1/17 去ジブリ：2026-12-10 10:00（日本時間）買 1 月入場（易瞬間售罄；無票不要當主線）",
    done: false,
    days: TODO_DAYS_BY_ID.ghibli,
  },
  {
    id: "return",
    text: "1/18 約 15:50–16:00 由大山住宿出發，趕日暮里 16:45 Skyliner（現行平日表，出發前再對）",
    done: false,
    days: TODO_DAYS_BY_ID["return"],
  },
  { id: "route-tokyo17", text: "大山至川越", done: false, days: TODO_DAYS_BY_ID["route-tokyo17"] },
  { id: "route-tokyo17-shinrin", text: "由大山住宿出發至森林公園駅", done: false, days: TODO_DAYS_BY_ID["route-tokyo17-shinrin"] },
  { id: "route-tokyo17-yanaka", text: "由大山住宿出發至旧古河庭園", done: false, days: TODO_DAYS_BY_ID["route-tokyo17-yanaka"] },
  { id: "route-tokyo17-nikko", text: "大山至東武日光（輪王寺）", done: false, days: TODO_DAYS_BY_ID["route-tokyo17-nikko"] },
  { id: "route-depart", text: "大山至浅草", done: false, days: TODO_DAYS_BY_ID["route-depart"] },
  { id: "route-depart-outlet", text: "由大山住宿出發，前往バスターミナル東京八重洲", done: false, days: TODO_DAYS_BY_ID["route-depart-outlet"] },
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
