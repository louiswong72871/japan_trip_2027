import { days, type DayId } from "./pages";
import type { AlternativeSlotLabel } from "./selectedOptions";
import { refs } from "./refs";
import { resolveTripTab } from "./todoVisibility";

export type MustPayAmount =
  | { kind: "yen"; value: number; approx?: boolean }
  | { kind: "range"; min: number; max: number; approx?: boolean }
  | { kind: "tba" };

export type MustPayItem = {
  purpose: string;
  amount: MustPayAmount;
  note?: string;
  href?: string;
  /** When false, keep on the itinerary chip but omit from money-record totals. */
  countInMoney?: boolean;
  /** Documented cash-only payment; money-record rows mark 現金 left of the name. */
  cash?: boolean;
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
          {
            purpose: "龍運 A41 往機場 T2",
            href: refs.kmbA41.href,
            amount: { kind: "tba" },
            countInMoney: false,
          },
          {
            purpose: "仙台空港アクセス線（IC）",
            href: refs.senatFare.href,
            amount: { kind: "yen", value: 672 },
          },
        ],
      },
    ],
  },
  ginzan: {
    plans: [
      {
        id: "tour",
        label: "報團前往（早上山寺）",
        items: [
          {
            purpose: "JR 仙山線（仙台→山寺→山形）",
            href: refs.senzan.href,
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "立石寺入山（大人）",
            href: refs.yamaderaOfficial.href,
            amount: { kind: "yen", value: 500 },
            note: "現金",
            cash: true,
          },
          {
            purpose: "高速巴士回程（山形→仙台）",
            amount: { kind: "yen", value: 1100 },
            note: "片道目安；出發前再對",
          },
          { purpose: "銀山接駁巴士（團不含）",
            href: refs.shuttle.href, amount: { kind: "tba" } },
        ],
      },
      {
        id: "tour-rinno",
        label: "報團前往（早上仙台輪王寺）",
        items: [
          {
            purpose: "仙台輪王寺庭園（大人）",
            href: refs.sendaiRinnoji.href,
            amount: { kind: "yen", value: 300 },
            note: "現金",
            cash: true,
          },
          {
            purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 },
          },
          { purpose: "銀山接駁巴士（團不含）",
            href: refs.shuttle.href, amount: { kind: "tba" } },
        ],
      },
      {
        id: "self",
        label: "自行前往（早上山寺）",
        items: [
          {
            purpose: "JR 仙山線（仙台→山寺→山形）",
            href: refs.senzan.href,
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "立石寺入山（大人）",
            href: refs.yamaderaOfficial.href,
            amount: { kind: "yen", value: 500 },
            note: "現金",
            cash: true,
          },
          { purpose: "山交巴士來回（山形駅前↔大正ろまん館）",
            amount: { kind: "tba" } },
          {
            purpose: "官方接駁入村（往返）",
            href: refs.shuttle.href,
            amount: { kind: "yen", value: 1500, approx: true },
            note: "提前預訂 1,200 日圓",
          },
          {
            purpose: "高速巴士回程（山形→仙台）",
            amount: { kind: "yen", value: 1100 },
            note: "片道目安；出發前再對",
          },
        ],
      },
      {
        id: "self-rinno",
        label: "自行前往（早上仙台輪王寺）",
        items: [
          {
            purpose: "仙台輪王寺庭園（大人）",
            href: refs.sendaiRinnoji.href,
            amount: { kind: "yen", value: 300 },
            note: "現金",
            cash: true,
          },
          { purpose: "高速巴士來回（仙台↔山形）",
            amount: { kind: "yen", value: 2200 } },
          { purpose: "山交巴士來回（山形駅前↔大正ろまん館）",
            amount: { kind: "tba" } },
          {
            purpose: "官方接駁入村（往返）",
            href: refs.shuttle.href,
            amount: { kind: "yen", value: 1500, approx: true },
            note: "提前預訂 1,200 日圓",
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
            cash: true,
          },
        ],
      },
      {
        id: "tohoku",
        label: "東北本線＋市民巴士",
        items: [
          {
            purpose: "東北本線普通運賃（仙台→白石）",
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "市民巴士（白石駅→狐狸村）（一般）",
            href: refs.shiroishiCitizenBus.href,
            amount: { kind: "yen", value: 200 },
            note: "車內無找續",
          },
          {
            purpose: "循環巴士回白石蔵王駅（大人）",
            href: refs.takeya.href,
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "新幹線自由席回仙台",
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "狐狸村入場",
            href: refs.foxHome.href,
            amount: { kind: "yen", value: 1500 },
            note: "現場現金",
            cash: true,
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
            amount: { kind: "yen", value: 2400, approx: true },
            note: "出發前再對",
          },
          {
            purpose: "蔵王ロープウェイ 地蔵山頂往復（大人）",
            href: refs.ropewayTicket.href,
            amount: { kind: "yen", value: 4400, approx: true },
            note: "出發前再對",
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
            amount: { kind: "yen", value: 2400, approx: true },
            note: "出發前再對",
          },
        ],
      },
      {
        id: "direct",
        label: "好天：東口 76番直達",
        items: [
          {
            purpose: "冬季直達巴士來回（仙台東口↔蔵王温泉）",
            href: refs.directBus.href,
            amount: { kind: "yen", value: 5600 },
            note: "大人片道 2,800 日圓×2；無往復割引",
          },
          {
            purpose: "蔵王ロープウェイ 地蔵山頂往復（大人）",
            href: refs.ropewayTicket.href,
            amount: { kind: "yen", value: 4400, approx: true },
            note: "出發前再對",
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
            amount: { kind: "yen", value: 11430, approx: true },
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
            amount: { kind: "range", min: 6600, max: 7300, approx: true },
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
      {
        id: "nikko",
        label: "全日：日光山輪王寺",
        items: [
          {
            purpose: "鐵路來回（大山↔東武日光；含特急時出發前再對）",
            href: refs.tobuNikkoLtdExp.href,
            amount: { kind: "tba" },
            note: "出發前再對",
          },
          {
            purpose: "輪王寺券（三佛堂＋大猷院）（大人）",
            href: refs.nikkoRinnojiInfo.href,
            amount: { kind: "yen", value: 900 },
            note: "現金；冬套票受付至 13:30",
            cash: true,
          },
          {
            purpose: "日光東照宮（大人）",
            href: refs.nikkoToshogu.href,
            amount: { kind: "yen", value: 1600 },
            note: "現金；順路",
            cash: true,
          },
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

export type SelectedTripLookup = {
  selectedId: (dayId: DayId, slot: AlternativeSlotLabel) => string | null;
  selectedVisitId: (args: { dayId: DayId; attractionId: string }) => string | null;
};

export type DayMustPaySnapshot = {
  dayId: DayId;
  plan: MustPayPlan | null;
  items: MustPayItem[];
  total: MustPayAmount | null;
  hasTba: boolean;
};

const GINZAN_SELF_ID = "ginzan-afternoon-highway-bus";
const GINZAN_RINNO_ID = "ginzan-morning-sendai-rinnoji";
const GINZAN_MORNING_OPTIONS = [GINZAN_RINNO_ID];
const FOX_TOHOKU_ID = "fox-morning-tohoku-citizen-bus";
const JUHYO_ONSEN_ID = "juhyo-weather-onsen-town";
const JUHYO_DIRECT_ID = "juhyo-weather-east-direct";
const DONTO_WALK_ID = "donto-afternoon-matsushima-walk";
const TOKYO17_KURA_ID = "tokyo17-morning-kura-town";
const TOKYO17_OTHER_MORNING = ["tokyo17-morning-shinrin", "tokyo17-morning-yanaka"];
const TOKYO17_NIKKO_ID = "tokyo17-morning-nikko-rinnoji";
const DEPART_OUTLET_ID = "depart-morning-shisui-outlet";
const TOKYO17_MORNING_OPTIONS = [
  TOKYO17_KURA_ID,
  ...TOKYO17_OTHER_MORNING,
  TOKYO17_NIKKO_ID,
];
const FOX_MORNING_OPTIONS = [FOX_TOHOKU_ID];
const JUHYO_MORNING_OPTIONS = [JUHYO_DIRECT_ID, JUHYO_ONSEN_ID];
const DONTO_AFTERNOON_OPTIONS = [DONTO_WALK_ID];
const DEPART_MORNING_OPTIONS = [DEPART_OUTLET_ID];

export function addAmounts(
  left: MustPayAmount | null,
  item: MustPayAmount,
): MustPayAmount | null {
  if (item.kind === "tba") {
    return left;
  }
  if (left == null) {
    return item;
  }
  if (left.kind === "tba") {
    return item;
  }
  if (left.kind === "yen" && item.kind === "yen") {
    return {
      kind: "yen",
      value: left.value + item.value,
      approx: Boolean(left.approx || item.approx),
    };
  }
  const min =
    (left.kind === "range" ? left.min : left.value) +
    (item.kind === "range" ? item.min : item.value);
  const max =
    (left.kind === "range" ? left.max : left.value) +
    (item.kind === "range" ? item.max : item.value);
  const approx = Boolean(
    (left.kind === "yen" && left.approx) ||
      (item.kind === "yen" && item.approx) ||
      (left.kind === "range" && left.approx) ||
      (item.kind === "range" && item.approx) ||
      left.kind === "range" ||
      item.kind === "range",
  );
  if (min === max) {
    return { kind: "yen", value: min, approx };
  }
  return { kind: "range", min, max, approx };
}

export function planTotal(items: MustPayItem[]): MustPayAmount | null {
  return items.reduce<MustPayAmount | null>(
    (sum, item) => addAmounts(sum, item.amount),
    null,
  );
}

export function mustPayItem(dayId: DayId, planId: string, purpose: string): MustPayItem {
  const item = dayMustPay[dayId]?.plans
    .find((plan) => plan.id === planId)
    ?.items.find((entry) => entry.purpose === purpose);
  if (!item) {
    throw new Error(`Missing must-pay item: ${dayId}/${planId}/${purpose}`);
  }
  return item;
}

function planById(dayId: DayId, planId: string): MustPayPlan | null {
  return dayMustPay[dayId]?.plans.find((plan) => plan.id === planId) ?? null;
}

function pickItems(plan: MustPayPlan | null, purposes?: string[]): MustPayItem[] {
  if (!plan) {
    return [];
  }
  if (!purposes) {
    return plan.items;
  }
  return purposes.flatMap((purpose) => {
    const item = plan.items.find((entry) => entry.purpose === purpose);
    return item ? [item] : [];
  });
}

function slotTab(
  lookup: SelectedTripLookup,
  dayId: DayId,
  slot: AlternativeSlotLabel,
  optionIds: string[],
): string {
  return resolveTripTab(lookup.selectedId(dayId, slot), optionIds);
}

export function resolveMustPayPlan(
  dayId: DayId,
  lookup: SelectedTripLookup,
): { plan: MustPayPlan | null; items: MustPayItem[] } {
  switch (dayId) {
    case "ginzan": {
      const visit = lookup.selectedVisitId({ dayId: "ginzan", attractionId: "ginzan" });
      const morning = slotTab(lookup, "ginzan", "早上", GINZAN_MORNING_OPTIONS);
      const rinno = morning === GINZAN_RINNO_ID;
      const self = visit === GINZAN_SELF_ID;
      const plan = planById(
        "ginzan",
        self ? (rinno ? "self-rinno" : "self") : rinno ? "tour-rinno" : "tour",
      );
      return { plan, items: pickItems(plan) };
    }
    case "fox": {
      const morning = slotTab(lookup, "fox", "早上", FOX_MORNING_OPTIONS);
      const plan = planById("fox", morning === FOX_TOHOKU_ID ? "tohoku" : "main");
      return { plan, items: pickItems(plan) };
    }
    case "juhyo": {
      const morning = slotTab(lookup, "juhyo", "早上", JUHYO_MORNING_OPTIONS);
      const plan = planById(
        "juhyo",
        morning === JUHYO_ONSEN_ID ? "onsen" : morning === JUHYO_DIRECT_ID ? "direct" : "main",
      );
      return { plan, items: pickItems(plan) };
    }
    case "donto": {
      const plan = planById("donto", "main");
      const afternoon = slotTab(lookup, "donto", "下午", DONTO_AFTERNOON_OPTIONS);
      if (afternoon === DONTO_WALK_ID) {
        return { plan, items: pickItems(plan) };
      }
      return { plan, items: pickItems(plan, ["仙石線來回（仙台↔松島海岸）"]) };
    }
    case "tokyo17": {
      const morning = slotTab(lookup, "tokyo17", "早上", TOKYO17_MORNING_OPTIONS);
      if (morning === TOKYO17_NIKKO_ID) {
        const plan = planById("tokyo17", "nikko");
        return { plan, items: pickItems(plan) };
      }
      const plan = planById("tokyo17", "main");
      if (morning === TOKYO17_KURA_ID) {
        return { plan, items: pickItems(plan, ["東武東上線來回（大山↔川越）（IC）"]) };
      }
      if (TOKYO17_OTHER_MORNING.includes(morning)) {
        return { plan: null, items: [] };
      }
      return { plan, items: pickItems(plan) };
    }
    case "depart": {
      const morning = slotTab(lookup, "depart", "早上", DEPART_MORNING_OPTIONS);
      if (morning === DEPART_OUTLET_ID) {
        return { plan: null, items: [] };
      }
      const plan = planById("depart", "main");
      return { plan, items: pickItems(plan) };
    }
    default: {
      const plan = planById(dayId, "main");
      return { plan, items: pickItems(plan) };
    }
  }
}

export function moneyRecordItems(items: MustPayItem[]): MustPayItem[] {
  return items.filter((item) => item.countInMoney !== false);
}

export function dayMustPaySnapshot(
  dayId: DayId,
  lookup: SelectedTripLookup,
): DayMustPaySnapshot {
  const { plan, items: resolved } = resolveMustPayPlan(dayId, lookup);
  const items = moneyRecordItems(resolved);
  const hasTba = items.some((item) => item.amount.kind === "tba");
  let total = planTotal(items);
  if (total && hasTba) {
    total =
      total.kind === "yen"
        ? { ...total, approx: true }
        : total.kind === "range"
          ? { ...total, approx: true }
          : total;
  }
  return {
    dayId,
    plan,
    items,
    total,
    hasTba,
  };
}

export function tripMustPaySnapshots(lookup: SelectedTripLookup): DayMustPaySnapshot[] {
  return days.map((day) => dayMustPaySnapshot(day.id, lookup));
}

export function tripMustPayTotal(snapshots: DayMustPaySnapshot[]): {
  total: MustPayAmount | null;
  hasTba: boolean;
} {
  const items = snapshots.flatMap((entry) => entry.items);
  const hasTba = items.some((item) => item.amount.kind === "tba");
  let total = planTotal(items);
  if (total && hasTba) {
    total =
      total.kind === "yen"
        ? { ...total, approx: true }
        : total.kind === "range"
          ? { ...total, approx: true }
          : total;
  }
  return { total, hasTba };
}
