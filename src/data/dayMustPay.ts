import type { DayId } from "./pages";
import { refs } from "./refs";

export type MustPayAmount =
  | { kind: "yen"; value: number; approx?: boolean }
  | { kind: "range"; min: number; max: number }
  | { kind: "tba" };

export type MustPayItem = {
  purpose: string;
  amount: MustPayAmount;
  note?: string;
  href?: string;
};

export type MustPayPlan = {
  id: string;
  label: string;
  items: MustPayItem[];
};

export type DayMustPayEntry = {
  plans: MustPayPlan[];
};

export const dayMustPay: Partial<Record<DayId, DayMustPayEntry>> = {
  arrive: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          { purpose: "龍運 A41 往機場 T2",
            href: refs.kmbA41.href, amount: { kind: "tba" } },
          {
            purpose: "仙台空港アクセス線",
            href: refs.senatFare.href,
            amount: { kind: "yen", value: 680 },
            note: "大人；IC 則 672 日圓",
          },
        ],
      },
    ],
  },
  ginzan: {
    plans: [
      {
        id: "tour",
        label: "報團前往（KKday 183402）",
        items: [
          { purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 } },
          { purpose: "銀山接駁巴士（團不含）",
            href: refs.shuttle.href, amount: { kind: "tba" } },
        ],
      },
      {
        id: "self",
        label: "自行前往",
        items: [
          { purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 } },
          { purpose: "山交巴士來回（山形駅前↔大正ろまん館）",
            amount: { kind: "tba" } },
          {
            purpose: "官方接駁入村（往返）",
            href: refs.shuttle.href,
            amount: { kind: "yen", value: 1500 },
            note: "提前預訂 1,200 日圓；現行參考",
          },
        ],
      },
    ],
  },
  fox: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          {
            purpose: "新幹線自由席來回（仙台↔白石蔵王）",
            amount: { kind: "yen", value: 3380, approx: true },
          },
          { purpose: "循環巴士來回（白石蔵王↔狐狸村）（大人）",
            href: refs.takeya.href, amount: { kind: "yen", value: 2000 } },
          {
            purpose: "狐狸村入場",
            href: refs.foxHome.href,
            amount: { kind: "yen", value: 1500 },
            note: "現場現金",
          },
        ],
      },
    ],
  },
  juhyo: {
    plans: [
      {
        id: "main",
        label: "主線（早出發看樹冰）",
        items: [
          { purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 } },
          {
            purpose: "蔵王巴士來回（去 Z90／回 C2）",
            amount: { kind: "yen", value: 2400 },
            note: "現行參考",
          },
          {
            purpose: "蔵王ロープウェイ 地蔵山頂往復（大人）",
            href: refs.ropewayTicket.href,
            amount: { kind: "yen", value: 4400 },
            note: "現行參考",
          },
        ],
      },
      {
        id: "onsen",
        label: "天氣不好改温泉街",
        items: [
          { purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 } },
          {
            purpose: "蔵王巴士來回（去 Z90／回 C2）",
            amount: { kind: "yen", value: 2400 },
            note: "現行參考",
          },
          {
            purpose: "入浴（優先かわらや）",
            amount: { kind: "yen", value: 600 },
            note: "或下湯 300 日圓",
          },
        ],
      },
    ],
  },
  donto: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          { purpose: "仙石線來回（仙台↔松島海岸）", amount: { kind: "yen", value: 880 } },
          { purpose: "瑞巌寺（大人）",
            href: refs.zuiganjiGuide.href, amount: { kind: "yen", value: 1000 } },
          { purpose: "福浦橋通行（大人）", amount: { kind: "yen", value: 300 } },
        ],
      },
    ],
  },
  tokyo: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          {
            purpose: "はやぶさ指定席（大人）",
            href: refs.seatSale.href,
            amount: { kind: "yen", value: 11430 },
            note: "現行通常期，出發前再對",
          },
          { purpose: "東京駅至大山（IC）", amount: { kind: "yen", value: 370 } },
        ],
      },
    ],
  },
  harry: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          { purpose: "大山至豊島園（IC）", amount: { kind: "yen", value: 370 } },
          {
            purpose: "哈利波特影城 Standard（大人）",
            href: refs.studioTickets.href,
            amount: { kind: "range", min: 6600, max: 7300 },
          },
        ],
      },
    ],
  },
  tokyo17: {
    plans: [
      {
        id: "main",
        label: "主線（川越）",
        items: [
          { purpose: "東武東上線來回（大山↔川越）（IC）", amount: { kind: "yen", value: 858 } },
          { purpose: "喜多院（大人）",
            href: refs.kitainVisit.href, amount: { kind: "yen", value: 400 } },
        ],
      },
    ],
  },
  depart: {
    plans: [
      {
        id: "main",
        label: "主線",
        items: [
          { purpose: "大山至浅草往返", amount: { kind: "tba" } },
          { purpose: "大山至日暮里（IC）", amount: { kind: "yen", value: 370 } },
          {
            purpose: "Skyliner 至成田第2航廈",
            href: refs.skylinerTimetable.href,
            amount: { kind: "yen", value: 2470, approx: true },
          },
        ],
      },
    ],
  },
};
