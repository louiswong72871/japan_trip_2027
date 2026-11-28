import { confirmationById, type ConfirmStatus } from "./confirmations";
import { days, type DayId } from "./pages";
import { refs } from "./refs";

/**
 * Purchase / reservation reminders, using only sale times already recorded in
 * confirmations.ts and todos.ts. No on-sale dates are invented here.
 */
export type TicketSaleKind = "already-on-sale" | "opens-at" | "asap" | "before-departure";

export type TicketSaleAt = {
  /** Calendar date and clock in Japan time (Asia/Tokyo). */
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

export type TicketReminderDay = {
  id: DayId;
  optional?: boolean;
};

export type TicketReminderItem = {
  confirmationId: string;
  saleKind: TicketSaleKind;
  /** Present only when confirmations.ts / todos.ts record a Japan-time on-sale clock. */
  saleAt?: TicketSaleAt;
  /** Existing canvas / todo wording; not a new fact. */
  saleNote?: string;
  href?: string;
  linkLabel?: string;
  days: TicketReminderDay[];
};

export const ticketReminderItems: TicketReminderItem[] = [
  {
    confirmationId: "harry",
    saleKind: "already-on-sale",
    saleNote: "已開放至 2027-03-31 入場；日曆可選不等於有位。",
    href: refs.studioTickets.href,
    linkLabel: refs.studioTickets.title,
    days: [{ id: "harry" }, { id: "tokyo17", optional: true }],
  },
  {
    confirmationId: "sumo",
    saleKind: "opens-at",
    saleAt: { year: 2026, month: 12, day: 5, hour: 10, minute: 0 },
    saleNote: "只在已有票時改走備選。一般発売 2026-12-05 10:00（日本時間）。日曆可選不等於有位。",
    href: refs.sumoTickets.href,
    linkLabel: refs.sumoTickets.title,
    days: [{ id: "tokyo17", optional: true }],
  },
  {
    confirmationId: "ghibli",
    saleKind: "opens-at",
    saleAt: { year: 2026, month: 12, day: 10, hour: 10, minute: 0 },
    saleNote: "只在已有日時指定票時改走。2026-12-10 10:00（日本時間）開賣；無票不要當主線。",
    href: refs.ghibliTicket.href,
    linkLabel: refs.ghibliTicket.title,
    days: [{ id: "tokyo17", optional: true }],
  },
  {
    confirmationId: "hayabusa",
    saleKind: "opens-at",
    saleAt: { year: 2026, month: 12, day: 15, hour: 10, minute: 0 },
    saleNote: "座位預計 2026-12-15 10:00（日本時間）開賣，現在還買不到。",
    href: refs.seatSale.href,
    linkLabel: refs.seatSale.title,
    days: [{ id: "tokyo" }],
  },
  {
    confirmationId: "sky",
    saleKind: "opens-at",
    saleAt: { year: 2027, month: 1, day: 2, hour: 0, minute: 0 },
    saleNote: "1/16 傍晚；2027-01-02 00:00（日本時間）開賣，前一日可免費取消。",
    href: refs.skyTickets.href,
    linkLabel: refs.skyTickets.title,
    days: [{ id: "harry" }, { id: "tokyo17", optional: true }],
  },
  {
    confirmationId: "kkday-183402",
    saleKind: "asap",
    saleNote: "無固定開賣日，盡早下訂。",
    href: refs.kkday.href,
    linkLabel: refs.kkday.title,
    days: [{ id: "ginzan" }],
  },
  {
    confirmationId: "teamlab",
    saleKind: "asap",
    saleNote: "預購 1/15 下午（改期則改 1/17）。須官網日時指定，現場窗口不賣。無固定開賣日。",
    href: refs.teamlabTickets.href,
    linkLabel: refs.teamlabTickets.title,
    days: [{ id: "tokyo" }, { id: "tokyo17", optional: true }],
  },
  {
    confirmationId: "return-skyliner",
    saleKind: "before-departure",
    saleNote: "現行平日表，出發前再對。全車指定席，要先取位。",
    href: refs.skylinerTimetable.href,
    linkLabel: refs.skylinerTimetable.title,
    days: [{ id: "depart" }],
  },
];

export type TicketStatusKind = "on-sale" | "countdown" | "asap" | "before-departure";

export type ResolvedTicketReminder = {
  item: TicketReminderItem;
  label: string;
  optional: boolean;
  whenLabel: string;
  statusKind: TicketStatusKind;
  statusLabel: string;
  sortKey: number;
  section: "on-sale" | "scheduled" | "flex";
};

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function saleInstant(saleAt: TicketSaleAt): Date {
  return new Date(
    `${saleAt.year}-${pad(saleAt.month)}-${pad(saleAt.day)}T${pad(saleAt.hour)}:${pad(saleAt.minute)}:00+09:00`,
  );
}

function formatParts(date: Date, timeZone: string): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    date: `${read("year")}-${read("month")}-${read("day")}`,
    time: `${read("hour")}:${read("minute")}`,
  };
}

export function formatSaleWhen(saleAt: TicketSaleAt): string {
  const instant = saleInstant(saleAt);
  const jst = formatParts(instant, "Asia/Tokyo");
  const hkt = formatParts(instant, "Asia/Hong_Kong");
  if (jst.date === hkt.date) {
    return `${jst.date} ${jst.time}（日本時間）＝ ${hkt.time}（香港時間）`;
  }
  return `${jst.date} ${jst.time}（日本時間）＝ ${hkt.date} ${hkt.time}（香港時間）`;
}

function daysUntil(target: Date, now: Date): number {
  return Math.ceil((target.getTime() - now.getTime()) / 86_400_000);
}

const SECTION_ORDER = { "on-sale": 0, scheduled: 1, flex: 2 } as const;

export function resolveTicketReminder(item: TicketReminderItem, now: Date): ResolvedTicketReminder {
  const confirmation = confirmationById[item.confirmationId];
  const optional = Boolean(confirmation?.optional) || item.days.every((day) => day.optional);
  if (item.saleKind === "opens-at" && item.saleAt) {
    const opens = saleInstant(item.saleAt);
    const remaining = daysUntil(opens, now);
    const onSale = remaining <= 0;
    return {
      item,
      label: confirmation?.label ?? item.confirmationId,
      optional,
      whenLabel: formatSaleWhen(item.saleAt),
      statusKind: onSale ? "on-sale" : "countdown",
      statusLabel: onSale ? "已開賣／可留意" : `距離開賣還有 ${remaining} 天`,
      sortKey: opens.getTime(),
      section: "scheduled",
    };
  }
  if (item.saleKind === "already-on-sale") {
    return {
      item,
      label: confirmation?.label ?? item.confirmationId,
      optional,
      whenLabel: item.saleNote ?? "已開賣／可留意",
      statusKind: "on-sale",
      statusLabel: "已開賣／可留意",
      sortKey: 0,
      section: "on-sale",
    };
  }
  if (item.saleKind === "before-departure") {
    return {
      item,
      label: confirmation?.label ?? item.confirmationId,
      optional,
      whenLabel: "無固定開賣日 · 出發前再對",
      statusKind: "before-departure",
      statusLabel: "出發前再對",
      sortKey: Number.MAX_SAFE_INTEGER,
      section: "flex",
    };
  }
  return {
    item,
    label: confirmation?.label ?? item.confirmationId,
    optional,
    whenLabel: "無固定開賣日 · 盡早確認／出發前",
    statusKind: "asap",
    statusLabel: "盡早確認／出發前",
    sortKey: Number.MAX_SAFE_INTEGER - 1,
    section: "flex",
  };
}

export function listTicketReminders(now: Date = new Date()): ResolvedTicketReminder[] {
  return ticketReminderItems
    .map((item) => resolveTicketReminder(item, now))
    .sort((a, b) => {
      const section = SECTION_ORDER[a.section] - SECTION_ORDER[b.section];
      if (section !== 0) {
        return section;
      }
      if (a.sortKey !== b.sortKey) {
        return a.sortKey - b.sortKey;
      }
      return a.label.localeCompare(b.label, "zh-Hant");
    });
}

export const TICKET_SECTION_LABELS: Record<ResolvedTicketReminder["section"], string> = {
  "on-sale": "已開賣／可留意",
  scheduled: "指定開賣日",
  flex: "盡早確認／出發前",
};

export function dayButtonLabel(id: DayId, optional?: boolean): string {
  const page = days.find((day) => day.id === id);
  const datePart = page ? page.label.split(" ")[0] : id;
  return optional ? `${datePart}（備選）` : datePart;
}

export function countPendingTicketReminders(getStatus: (id: string) => ConfirmStatus): number {
  return ticketReminderItems.filter((item) => getStatus(item.confirmationId) === "pending").length;
}
