import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  MoneyRecordDialog,
  MoneyRecordView,
} from "../components/DayMustPay";
import { days } from "../data/pages";
import { SELECTED_OPTIONS_STORAGE_KEY } from "../data/selectedOptions";
import {
  MONEY_RECORDS_STORAGE_KEY,
  dayMoneyView,
  isUserMoneyRecord,
  parseYenAmount,
  readMoneyRecords,
  tripMoneyTotal,
  tripMoneyViews,
  withoutMoneyRecord,
  type UserMoneyRecord,
} from "../data/moneyRecords";
import {
  TODO_STORAGE_KEY,
  initialTodos,
  isUserCreatedTodo,
  readTodos,
} from "../data/todos";
import { addAmounts, type MustPayAmount, type SelectedTripLookup } from "../data/dayMustPay";
import { ArriveDay } from "../days/ArriveDay";
import { DepartDay } from "../days/DepartDay";
import { DontoDay } from "../days/DontoDay";
import { JuhyoDay } from "../days/JuhyoDay";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { MoneyRecordProvider } from "../hooks/useMoneyRecord";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { TodosProvider } from "../hooks/useTodos";

const USER_LUNCH: UserMoneyRecord = {
  id: "money-test-lunch",
  dayId: "donto",
  purpose: "自費午餐",
  yen: 1000,
};

const emptyLookup: SelectedTripLookup = {
  selectedId: () => null,
  selectedVisitId: () => null,
};

const yanakaLookup: SelectedTripLookup = {
  selectedId: (dayId, slot) =>
    dayId === "tokyo17" && slot === "早上" ? "tokyo17-morning-yanaka" : null,
  selectedVisitId: () => null,
};

function providers(children: ReactNode) {
  return (
    <ConfirmationsProvider>
      <SelectedOptionsProvider>
        <SelectedTimesProvider>
          <FoodPeriodsProvider>
            <TodosProvider>
              <MoneyRecordProvider>{children}</MoneyRecordProvider>
            </TodosProvider>
          </FoodPeriodsProvider>
        </SelectedTimesProvider>
      </SelectedOptionsProvider>
    </ConfirmationsProvider>
  );
}


function yenText(amount: MustPayAmount | null): string {
  if (!amount || amount.kind === "tba") {
    return "";
  }
  if (amount.kind === "range") {
    return `${amount.min.toLocaleString("zh-HK")}–${amount.max.toLocaleString("zh-HK")}`;
  }
  return amount.value.toLocaleString("zh-HK");
}

function expect(failures: string[], condition: boolean, message: string) {
  if (!condition) {
    failures.push(message);
  }
}

function htmlOutsideDialogs(html: string): string {
  return html.replace(/<dialog\b[\s\S]*?<\/dialog>/g, "");
}

function dialogMarkup(html: string): string {
  const parts: string[] = [];
  const re = /<dialog\b[\s\S]*?<\/dialog>/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    parts.push(match[0]);
  }
  return parts.join("\n");
}

function moneyDialogMarkup(html: string): string {
  return (
    dialogMarkup(html)
      .split(/<\/dialog>/)
      .find((part) => part.includes("費用紀錄 · 每人（大人）")) ?? ""
  );
}

function seedRecords(records: UserMoneyRecord[]) {
  window.localStorage.setItem(MONEY_RECORDS_STORAGE_KEY, JSON.stringify(records));
}

function clearRecords() {
  window.localStorage.removeItem(MONEY_RECORDS_STORAGE_KEY);
  window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
  window.localStorage.removeItem(TODO_STORAGE_KEY);
}

function sectionMarkup(html: string, className: string): string {
  const start = html.search(new RegExp(`<[^>]*class="[^"]*\\b${className}\\b[^"]*"`));
  if (start < 0) {
    return "";
  }
  const openEnd = html.indexOf(">", start);
  if (openEnd < 0) {
    return "";
  }
  const tag = html.slice(start + 1, openEnd).trim().split(/[\s>]/)[0];
  const close = `</${tag}>`;
  const end = html.indexOf(close, openEnd + 1);
  return end < 0 ? html.slice(start) : html.slice(start, end + close.length);
}

function hasMoneyHkd(html: string): boolean {
  return html.includes("money-hkd") || html.includes("約 HK") || html.includes("港元");
}

function otherDayLabels(dayId: string): string[] {
  return days.filter((day) => day.id !== dayId).map((day) => day.label);
}

export function runMoneyRecordChecks(): string[] {
  const failures: string[] = [];

  expect(failures, parseYenAmount(1500) === 1500, "parseYenAmount accepts a positive integer");
  expect(failures, parseYenAmount("1,500") === 1500, "parseYenAmount accepts comma-separated yen");
  expect(failures, parseYenAmount("１５００") === 1500, "parseYenAmount accepts full-width digits");
  expect(failures, parseYenAmount(0) == null, "parseYenAmount rejects zero");
  expect(failures, parseYenAmount(-3) == null, "parseYenAmount rejects a negative amount");
  expect(failures, parseYenAmount("abc") == null, "parseYenAmount rejects non-numeric text");
  expect(failures, parseYenAmount("1.5") == null, "parseYenAmount rejects a decimal amount");

  const planned = dayMoneyView("donto", emptyLookup, []);
  const withLunch = dayMoneyView("donto", emptyLookup, [USER_LUNCH]);
  expect(failures, planned.total?.kind === "yen", "donto planned total is a yen amount");
  expect(
    failures,
    planned.total?.kind === "yen" &&
      withLunch.total?.kind === "yen" &&
      withLunch.total.value === planned.total.value + USER_LUNCH.yen,
    "user-added yen is included in the day total",
  );

  const plannedTrip = tripMoneyTotal(tripMoneyViews(emptyLookup, []));
  const lunchTrip = tripMoneyTotal(tripMoneyViews(emptyLookup, [USER_LUNCH]));
  const expectedTrip = addAmounts(plannedTrip.total, { kind: "yen", value: USER_LUNCH.yen });
  expect(failures, plannedTrip.total != null && plannedTrip.total.kind !== "tba", "trip planned total is a usable amount");
  expect(
    failures,
    JSON.stringify(lunchTrip.total) === JSON.stringify(expectedTrip),
    "user-added yen is included in the trip total",
  );

  const emptyDay = dayMoneyView("tokyo17", yanakaLookup, []);
  expect(
    failures,
    emptyDay.isEmpty && emptyDay.total == null,
    "a day with no planned items and no user records has an empty state, not a broken total",
  );

  const kept = withoutMoneyRecord([USER_LUNCH], "狐狸村入場");
  expect(
    failures,
    kept.length === 1 && kept[0]?.id === USER_LUNCH.id && !isUserMoneyRecord("狐狸村入場"),
    "built-in items cannot be removed from the ledger",
  );
  expect(
    failures,
    withoutMoneyRecord([USER_LUNCH], USER_LUNCH.id).length === 0,
    "user-added records can be removed from the ledger",
  );

  const otherKey = "sendai-2027-selected-options";
  const otherValue = window.localStorage.getItem(otherKey);
  seedRecords([USER_LUNCH]);
  const loaded = readMoneyRecords();
  expect(
    failures,
    loaded.length === 1 && loaded[0]?.purpose === "自費午餐" && loaded[0]?.yen === 1000,
    "user money records persist under sendai-2027-money-records",
  );
  expect(
    failures,
    window.localStorage.getItem(otherKey) === otherValue,
    "reading money records does not clobber selected-options storage",
  );

  const html = renderToStaticMarkup(
    providers(
      <>
        <DontoDay />
        <MoneyRecordDialog onJumpDay={() => {}} />
      </>,
    ),
  );
  const outside = htmlOutsideDialogs(html);
  const dialog = moneyDialogMarkup(html);
  const plannedTotalText = yenText(planned.total);
  const lunchTotalText = yenText(withLunch.total);
  const tripTotalText = yenText(lunchTrip.total);

  expect(failures, outside.includes("本日結算"), "the day page still shows the 本日結算 heading");
  const dayMoneyBar = sectionMarkup(outside, "day-money");
  expect(
    failures,
    Boolean(dayMoneyBar) &&
      dayMoneyBar.includes("day-must-pay-trigger") &&
      dayMoneyBar.includes("本日結算") &&
      Boolean(lunchTotalText) &&
      dayMoneyBar.includes(lunchTotalText) &&
      !dayMoneyBar.includes(plannedTotalText) &&
      !dayMoneyBar.includes("狐狸村入場") &&
      !dayMoneyBar.includes("自費午餐") &&
      !dayMoneyBar.includes("aria-label=\"用途\"") &&
      !dayMoneyBar.includes("新增"),
    "the day page shows a full-width 本日結算 control with that day's sum, not the itemized list or add form",
  );
  expect(
    failures,
    !outside.includes("刪除「狐狸村入場」") && !dialog.includes("刪除「狐狸村入場」"),
    "built-in must-pay rows have no remove control",
  );
  expect(
    failures,
    dialog.includes("刪除「自費午餐」") && outside.includes("刪除「自費午餐」"),
    "user-added rows can be removed from the trip dialog and from the day 紀錄 money list",
  );
  expect(
    failures,
    dialog.includes("仙台空港アクセス線") &&
      dialog.includes("狐狸村入場") &&
      dialog.includes("自費午餐") &&
      !dialog.includes("money-record-day-toggle"),
    "the trip dialog lists each expense row under its day, without a collapsed accordion",
  );
  expect(failures, dialog.includes("前往該日"), "the trip dialog keeps 前往該日");
  expect(
    failures,
    Boolean(tripTotalText) && dialog.includes(tripTotalText),
    "the trip dialog total includes the user-added amount",
  );
  expect(
    failures,
    days.every((day) => dialog.includes(day.label)),
    "the trip dialog lists every day's heading",
  );
  expect(failures, dialog.includes("全程"), "the trip dialog shows the trip sum");
  expect(
    failures,
    !hasMoneyHkd(dialog) && !dialog.includes("已知合計"),
    "the trip dialog shows yen only, without 約 HK$ or 已知合計",
  );
  expect(
    failures,
    !dialog.includes("未知") &&
      dialog.includes("~") &&
      !dialog.includes(">出發前再對<") &&
      !dialog.includes("約 ¥") &&
      !dialog.includes("約¥"),
    "money-record amounts use ~ for reference fares, leave unpublished ones blank, and show no 未知 or 出發前再對",
  );
  expect(
    failures,
    dialog.includes("仙台空港アクセス線（IC）") &&
      dialog.includes("672") &&
      !dialog.includes("680") &&
      !dialog.includes("大人；IC") &&
      !dialog.includes("IC則") &&
      !dialog.includes("IC 則"),
    "アクセス線 money rows show one IC adult fare ¥672, not the paper/IC dual note",
  );
  expect(
    failures,
    !dialog.includes('class="day-must-pay-cash"') &&
      !dialog.includes("day-must-pay-cash") &&
      dialog.includes("狐狸村入場") &&
      dialog.includes("（現金）") &&
      !dialog.includes("（現場現金）") &&
      !dialog.includes("現場現金"),
    "狐狸村入場 keeps 現金 as an unstyled note in the money dialog, without a highlighted badge or （現場現金）",
  );

  const dayMoney = sectionMarkup(outside, "day-money");
  expect(
    failures,
    Boolean(dayMoney) && !hasMoneyHkd(dayMoney) && !dayMoney.includes("已知合計"),
    "the day-page 本日結算 block shows yen only, without 約 HK$ or 已知合計",
  );

  const plannedTripTotalText = yenText(plannedTrip.total);
  const tripRecord = dayMoney.match(/<button[^>]*class="day-money-trip-btn"[^>]*>[\s\S]*?<\/button>/)?.[0] ?? "";
  expect(
    failures,
    dayMoney.includes("費用紀錄") &&
      Boolean(tripRecord) &&
      tripRecord.includes('aria-haspopup="dialog"') &&
      Boolean(tripTotalText) &&
      !tripRecord.includes(tripTotalText) &&
      Boolean(plannedTripTotalText) &&
      !tripRecord.includes(plannedTripTotalText) &&
      !tripRecord.includes("¥") &&
      !tripRecord.includes("day-must-pay-value") &&
      !hasMoneyHkd(tripRecord) &&
      !tripRecord.includes("已知合計"),
    "the day-page 費用紀錄 control opens the trip dialog, without showing a trip total",
  );

  const arriveDialog = renderToStaticMarkup(providers(<MoneyRecordView focusDay="arrive" />));
  const juhyoDialog = renderToStaticMarkup(providers(<MoneyRecordView focusDay="juhyo" />));
  const foxDayDialog = renderToStaticMarkup(providers(<MoneyRecordView focusDay="donto" />));
  const arriveTotalText = yenText(dayMoneyView("arrive", emptyLookup, [USER_LUNCH]).total);

  expect(
    failures,
    arriveDialog.includes("1/10 抵仙台") &&
      !arriveDialog.includes("龍運 A41 往機場 T2") &&
      arriveDialog.includes("仙台空港アクセス線（IC）") &&
      arriveDialog.includes("672") &&
      !arriveDialog.includes("680") &&
      !arriveDialog.includes("大人；IC") &&
      Boolean(arriveTotalText) &&
      arriveDialog.includes(arriveTotalText),
    "the day-opened dialog covers 1/10's money rows (without the Sha Tin airport bus) and that day's sum",
  );
  expect(
    failures,
    !foxDayDialog.includes('class="day-must-pay-cash"') &&
      !foxDayDialog.includes("day-must-pay-cash") &&
      foxDayDialog.includes("狐狸村入場") &&
      foxDayDialog.includes("（現金）") &&
      !foxDayDialog.includes("現場現金") &&
      !juhyoDialog.includes('class="day-must-pay-cash"') &&
      !juhyoDialog.includes("現金"),
    "day dialogs keep unstyled 現金 notes only for documented cash items (狐狸村 on 1/14), not 1/13 bus/ropeway rows, and do not use a highlighted badge",
  );
  expect(
    failures,
    otherDayLabels("arrive").every((label) => !arriveDialog.includes(label)) &&
      !arriveDialog.includes("前往該日") &&
      !arriveDialog.includes("狐狸村入場") &&
      !arriveDialog.includes("全程") &&
      !arriveDialog.includes("已知合計"),
    "the 1/10 day dialog does not list other days, 全程, 前往該日, or 已知合計",
  );
  expect(
    failures,
    juhyoDialog.includes("1/13 樹冰") &&
      otherDayLabels("juhyo").every((label) => !juhyoDialog.includes(label)) &&
      !juhyoDialog.includes("前往該日") &&
      !juhyoDialog.includes("仙台空港アクセス線") &&
      !juhyoDialog.includes("全程"),
    "the 1/13 day dialog covers only that day's expenses and sum",
  );
  expect(
    failures,
    foxDayDialog.includes("自費午餐") &&
      foxDayDialog.includes("刪除「自費午餐」") &&
      foxDayDialog.includes("aria-label=\"用途\"") &&
      foxDayDialog.includes("aria-label=\"日圓金額\"") &&
      foxDayDialog.includes("新增") &&
      !foxDayDialog.includes("前往該日") &&
      !hasMoneyHkd(arriveDialog) &&
      !hasMoneyHkd(juhyoDialog) &&
      !hasMoneyHkd(foxDayDialog),
    "the day-opened dialog can add or remove user-added rows and shows yen only",
  );

  expect(
    failures,
    initialTodos.every((item) => item.id !== "hotel" && item.id !== "flights") &&
      !isUserCreatedTodo("hotel") &&
      !isUserCreatedTodo("flights"),
    "hotel and flights are dropped from initialTodos and are not treated as user-created todos",
  );

  window.localStorage.setItem(
    TODO_STORAGE_KEY,
    JSON.stringify([
      { id: "hotel", text: "仙台酒店 1/10-15 已核實", done: true, days: ["arrive"] },
      { id: "flights", text: "去程與回程航班已核實", done: true, days: ["arrive", "depart"] },
      {
        id: "gyutan",
        text: "1/10 晚 味太助本店：週日可能須排隊",
        done: false,
        days: ["arrive"],
      },
    ]),
  );
  const loadedTodos = readTodos();
  expect(
    failures,
    loadedTodos.every((item) => item.id !== "hotel" && item.id !== "flights") &&
      loadedTodos.some((item) => item.id === "gyutan") &&
      !loadedTodos.some((item) => item.text === "仙台酒店 1/10-15 已核實") &&
      !loadedTodos.some((item) => item.text === "去程與回程航班已核實"),
    "readTodos drops hotel and flights even when they are stored in sendai-2027-todos",
  );

  const arrivePage = renderToStaticMarkup(providers(<ArriveDay />));
  const departPage = renderToStaticMarkup(providers(<DepartDay />));
  const juhyoPage = renderToStaticMarkup(providers(<JuhyoDay />));
  expect(
    failures,
    !arrivePage.includes("仙台酒店 1/10-15 已核實") &&
      !arrivePage.includes("去程與回程航班已核實") &&
      !departPage.includes("去程與回程航班已核實") &&
      !juhyoPage.includes("仙台酒店 1/10-15 已核實") &&
      !juhyoPage.includes("去程與回程航班已核實"),
    "the 紀錄 lists no longer show the removed hotel and flights items",
  );
  expect(
    failures,
    !arrivePage.includes("新增這天的待辦") &&
      !departPage.includes("新增這天的待辦") &&
      !juhyoPage.includes("新增這天的待辦") &&
      arrivePage.includes(">記帳</h3>") &&
      arriveDialog.includes("用途") &&
      arriveDialog.includes("日圓金額") &&
      arriveDialog.includes("新增") &&
      foxDayDialog.includes("用途") &&
      foxDayDialog.includes("日圓金額") &&
      foxDayDialog.includes("新增"),
    "day 紀錄 blocks no longer have an add-todo field, while the day money dialog still has 用途 / 日圓金額 / 新增",
  );

  clearRecords();
  return failures;
}
