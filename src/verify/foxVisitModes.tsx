import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ArriveDay } from "../days/ArriveDay";
import { DontoDay } from "../days/DontoDay";
import { FoxDay } from "../days/FoxDay";
import { GinzanDay } from "../days/GinzanDay";
import { SELECTED_OPTIONS_STORAGE_KEY } from "../data/selectedOptions";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { MoneyRecordProvider } from "../hooks/useMoneyRecord";
import { TodosProvider } from "../hooks/useTodos";
import { collapsedText, includesText } from "./visibleText";

const FOX_VISIT_KEY = "donto:visit:fox-village";
const FOX_TOUR_ID = "fox-morning-kkday-23981";
const MAIN_TRIP_TAB = "__main__";
const GINZAN_VISIT_KEY = "ginzan:visit:ginzan";
const GINZAN_SELF_ID = "ginzan-afternoon-highway-bus";
const GINZAN_TOUR_ID = "ginzan-tour-kkday-183402";

function providers(children: ReactNode) {
  return (
    <ConfirmationsProvider>
      <SelectedOptionsProvider>
        <SelectedTimesProvider>
          <FoodPeriodsProvider>
            <TodosProvider><MoneyRecordProvider>{children}</MoneyRecordProvider></TodosProvider>
          </FoodPeriodsProvider>
        </SelectedTimesProvider>
      </SelectedOptionsProvider>
    </ConfirmationsProvider>
  );
}

function seedVisit(key: string, selectedVisitId?: string | null) {
  if (typeof window === "undefined") {
    return;
  }
  if (selectedVisitId) {
    window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify({ [key]: selectedVisitId }));
    return;
  }
  window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
}

export function renderFoxDay(selectedOptions?: Record<string, string> | null): string {
  if (typeof window === "undefined") {
    return renderToStaticMarkup(providers(<FoxDay />));
  }
  if (selectedOptions) {
    window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify(selectedOptions));
  } else {
    window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
  }
  return renderToStaticMarkup(providers(<FoxDay />));
}

export function renderDontoDay(selectedOptions?: Record<string, string> | null): string {
  if (typeof window === "undefined") {
    return renderToStaticMarkup(providers(<DontoDay />));
  }
  if (selectedOptions) {
    window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify(selectedOptions));
  } else {
    window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
  }
  return renderToStaticMarkup(providers(<DontoDay />));
}

export function renderGinzanDay(selectedVisitId?: string | null): string {
  seedVisit(GINZAN_VISIT_KEY, selectedVisitId);
  return renderToStaticMarkup(providers(<GinzanDay />));
}

function extractPeriodBlocks(html: string): { label: string; html: string }[] {
  const marker = 'class="period-block"';
  const starts: number[] = [];
  let from = 0;
  while (true) {
    const at = html.indexOf(marker, from);
    if (at < 0) {
      break;
    }
    starts.push(at);
    from = at + marker.length;
  }
  return starts.map((start, index) => {
    const chunk = html.slice(start, starts[index + 1] ?? html.length);
    const heading = chunk.match(/class="period-heading"[^>]*>([^<]+)</);
    return { label: heading?.[1] ?? "", html: chunk };
  });
}

function block(html: string, label: string): string {
  return extractPeriodBlocks(html).find((period) => period.label === label)?.html ?? "";
}

function beforeFirstPeriod(html: string): string {
  const at = html.indexOf('class="period-block"');
  return at < 0 ? html : html.slice(0, at);
}

function count(html: string, needle: string): number {
  if (!needle) {
    return 0;
  }
  let n = 0;
  let from = 0;
  while (true) {
    const at = html.indexOf(needle, from);
    if (at < 0) {
      return n;
    }
    n += 1;
    from = at + needle.length;
  }
}

function tabButton(section: string, mode: "self" | "tour"): string {
  let from = 0;
  while (true) {
    const start = section.indexOf("<button", from);
    if (start < 0) {
      return "";
    }
    const end = section.indexOf("</button>", start);
    if (end < 0) {
      return "";
    }
    const button = section.slice(start, end + "</button>".length);
    if (button.includes('role="tab"') && button.includes(`data-visit-mode="${mode}"`)) {
      return button;
    }
    from = start + 1;
  }
}

function tabSelected(section: string, mode: "self" | "tour"): boolean | null {
  const button = tabButton(section, mode);
  if (!button) {
    return null;
  }
  if (button.includes('aria-selected="true"')) {
    return true;
  }
  if (button.includes('aria-selected="false"')) {
    return false;
  }
  return null;
}

function panelChunk(section: string): string {
  const classAt = section.indexOf('class="visit-mode-panel"');
  if (classAt < 0) {
    return "";
  }
  const start = section.lastIndexOf("<", classAt);
  if (start < 0) {
    return "";
  }
  let index = start;
  let depth = 0;
  while (index < section.length) {
    const nextOpen = section.indexOf("<div", index);
    const nextClose = section.indexOf("</div>", index);
    if (nextClose < 0) {
      return section.slice(start);
    }
    if (nextOpen >= 0 && nextOpen < nextClose) {
      depth += 1;
      index = nextOpen + 4;
      continue;
    }
    depth -= 1;
    index = nextClose + 6;
    if (depth === 0) {
      return section.slice(start, index);
    }
  }
  return section.slice(start);
}

function panelMeta(section: string): { mode: string; id: string; html: string } | null {
  const html = panelChunk(section);
  if (!html) {
    return null;
  }
  const tagEnd = html.indexOf(">");
  const tag = tagEnd < 0 ? html : html.slice(0, tagEnd);
  const mode = tag.match(/data-visit-mode="(self|tour)"/)?.[1];
  const id = tag.match(/data-visit-id="([^"]+)"/)?.[1];
  if (!mode || !id) {
    return null;
  }
  return { mode, id, html };
}

function tripTabButton(section: string, tabId: string): string {
  let from = 0;
  while (true) {
    const start = section.indexOf("<button", from);
    if (start < 0) {
      return "";
    }
    const end = section.indexOf("</button>", start);
    if (end < 0) {
      return "";
    }
    const button = section.slice(start, end + "</button>".length);
    if (button.includes('role="tab"') && button.includes(`data-trip-tab="${tabId}"`)) {
      return button;
    }
    from = start + 1;
  }
}

function tripTabSelected(section: string, tabId: string): boolean | null {
  const button = tripTabButton(section, tabId);
  if (!button) {
    return null;
  }
  if (button.includes('aria-selected="true"')) {
    return true;
  }
  if (button.includes('aria-selected="false"')) {
    return false;
  }
  return null;
}

function tripPanelChunk(section: string): string {
  const classAt = section.indexOf('class="period-trip-panel');
  if (classAt < 0) {
    return "";
  }
  const start = section.lastIndexOf("<", classAt);
  if (start < 0) {
    return "";
  }
  let index = start;
  let depth = 0;
  while (index < section.length) {
    const nextOpen = section.indexOf("<div", index);
    const nextClose = section.indexOf("</div>", index);
    if (nextClose < 0) {
      return section.slice(start);
    }
    if (nextOpen >= 0 && nextOpen < nextClose) {
      depth += 1;
      index = nextOpen + 4;
      continue;
    }
    depth -= 1;
    index = nextClose + 6;
    if (depth === 0) {
      return section.slice(start, index);
    }
  }
  return section.slice(start);
}

function tripPanelMeta(section: string): { id: string; html: string } | null {
  const html = tripPanelChunk(section);
  if (!html) {
    return null;
  }
  const tagEnd = html.indexOf(">");
  const tag = tagEnd < 0 ? html : html.slice(0, tagEnd);
  const id = tag.match(/data-trip-tab="([^"]+)"/)?.[1];
  if (!id) {
    return null;
  }
  return { id, html };
}

function expect(failures: string[], condition: boolean, message: string) {
  if (!condition) {
    failures.push(message);
  }
}

function expectTabs(
  failures: string[],
  section: string,
  label: string,
  selected: "self" | "tour",
  selectedId: string,
) {
  expect(failures, section.includes('role="tablist"'), `${label} missing visit-mode tablist`);
  expect(failures, Boolean(tabButton(section, "self") && tabButton(section, "tour")), `${label} missing 自行前往／報團前往 tabs`);
  expect(
    failures,
    tabSelected(section, "self") === (selected === "self") && tabSelected(section, "tour") === (selected === "tour"),
    `${label} expected ${selected} tab selected (self=${tabSelected(section, "self")}, tour=${tabSelected(section, "tour")})`,
  );
  expect(failures, !tabButton(section, selected).includes("visit-mode-tab-tick"), `${label} selected tab should not show a tick`);
  expect(
    failures,
    !tabButton(section, selected === "self" ? "tour" : "self").includes("visit-mode-tab-tick"),
    `${label} unselected tab should not show a tick`,
  );
  expect(
    failures,
    !tabButton(section, "self").includes('type="checkbox"') && !tabButton(section, "tour").includes('type="checkbox"'),
    `${label} tabs must not use a visit-mode checkbox`,
  );
  const panel = panelMeta(section);
  expect(
    failures,
    panel?.mode === selected && panel.id === selectedId,
    `${label} panel should be ${selected} (${selectedId}), got ${panel?.mode ?? "none"}:${panel?.id ?? "none"}`,
  );
}

export function runFoxVisitModeChecks(): string[] {
  const failures: string[] = [];

  const arrive = renderToStaticMarkup(providers(<ArriveDay />));
  expect(
    failures,
    !arrive.includes("visit-mode-pair") && !arrive.includes("visit-mode-tabs"),
    "Days without a self/tour pair must not get empty visit-mode tabs",
  );

  function splitPeriod(html: string, label: "早上" | "下午" | "晚上"): { main: string; supplement: string } {
    const period = block(html, label);
    const at = period.indexOf('class="period-supplements"');
    if (at < 0) {
      return { main: period, supplement: "" };
    }
    return { main: period.slice(0, at), supplement: period.slice(at) };
  }

  const emptyFox = renderFoxDay(null);
  expect(failures, count(emptyFox, "1/12 吃蠔") >= 1 || count(emptyFox, "松島吃蠔") >= 1, "Fox day heading did not render after oyster swap");
  expect(
    failures,
    count(emptyFox, 'class="visit-mode-pair"') === 0 && count(emptyFox, "visit-mode-tabs") === 0,
    "Fox day must not use 自行前往／報團前往 visit-mode tabs",
  );
  expect(failures, count(emptyFox, "選項1") === 0 && count(emptyFox, "選項2") === 0, "Fox schedules must not use 選項1／選項2 cards");
  expect(failures, !emptyFox.includes("交通／條件提醒"), "Fox day should not render a 交通／條件提醒 section");
  expect(
    failures,
    (block(emptyFox, "早上") ?? "").includes("松島かき小屋 MATSU") &&
      (block(emptyFox, "晚上") ?? "").includes("せり草庵"),
    "Fox 1/12 keeps oysters in the morning and せり草庵 in the evening",
  );

  const empty = renderDontoDay(null);
  expect(failures, count(empty, "1/14 狐狸村") >= 1 || count(empty, "宮城藏王狐狸村") >= 1, "Donto day heading did not render fox village after swap");
  expect(
    failures,
    count(empty, 'class="visit-mode-pair"') === 0 && count(empty, "visit-mode-tabs") === 0,
    "Donto/fox day must not use 自行前往／報團前往 visit-mode tabs",
  );
  expect(failures, count(empty, "選項1") === 0 && count(empty, "選項2") === 0, "Fox schedules must not use 選項1／選項2 cards");
  expect(failures, count(empty, ">自行前往</h4>") === 0 && count(empty, ">報團前往</h4>") === 0, "Donto day must not title the day as 自行前往／報團前往");
  expect(failures, !empty.includes("交通／條件提醒"), "Donto day should not render a 交通／條件提醒 section");

  const foxMorning = splitPeriod(empty, "早上");
  const foxAfternoon = splitPeriod(empty, "下午");
  const foxEvening = splitPeriod(empty, "晚上");
  const foxMorningPanel = tripPanelMeta(foxMorning.main);
  expect(
    failures,
    foxMorning.main.includes("period-trip-tabs") &&
      Boolean(tripTabButton(foxMorning.main, MAIN_TRIP_TAB)),
    "Donto morning should show period trip tabs for 新幹線＋循環巴士",
  );
  expect(
    failures,
    tripTabSelected(foxMorning.main, MAIN_TRIP_TAB) === true &&
      !tripTabButton(foxMorning.main, MAIN_TRIP_TAB).includes("period-trip-tab-tick") &&
      foxMorningPanel?.id === MAIN_TRIP_TAB,
    "Donto morning should default to the 新幹線＋循環巴士 tab",
  );
  expect(
    failures,
    tripTabButton(foxMorning.main, MAIN_TRIP_TAB).includes("新幹線＋循環巴士"),
    "Donto morning main tab label should be 新幹線＋循環巴士",
  );
  expect(
    failures,
    Boolean(
      foxMorningPanel?.html.includes("09:41") &&
        foxMorningPanel.html.includes("やまびこ 132號") &&
        foxMorningPanel.html.includes("10:15–10:49"),
    ),
    "Donto main morning should show the 09:41 shinkansen and 10:15 loop bus",
  );
  expect(
    failures,
    !foxMorningPanel?.html.includes("KKday 23981") &&
      !foxMorningPanel?.html.includes("尚未下訂") &&
      !foxMorningPanel?.html.includes("06:27–07:15") &&
      !foxMorningPanel?.html.includes("07:58–08:43"),
    "Donto main morning must not replace the timeline with the citizen-bus alternative or the charter backup",
  );
  expect(
    failures,
    foxAfternoon.main.includes("15:00–15:36（末班") && foxAfternoon.main.includes("やまびこ 141號"),
    "Donto main afternoon should show the 15:00 return bus and 15:51 shinkansen toward 松焚祭",
  );
  expect(
    failures,
    foxEvening.main.includes("松焚祭") && foxAfternoon.main.includes("不回酒店"),
    "Donto evening keeps 松焚祭; afternoon notes the direct station-to-festival connection",
  );

  const leftoverTour = renderDontoDay({ [FOX_VISIT_KEY]: FOX_TOUR_ID });
  const leftoverMorning = tripPanelMeta(splitPeriod(leftoverTour, "早上").main);
  expect(
    failures,
    count(leftoverTour, 'class="visit-mode-pair"') === 0 &&
      leftoverMorning?.id === MAIN_TRIP_TAB &&
      Boolean(leftoverMorning?.html.includes("やまびこ 132號")) &&
      leftoverTour.includes("15:00–15:36（末班") &&
      !leftoverMorning?.html.includes("KKday 23981"),
    "A previously saved Fox tour id must not switch the day off the public-transport main timeline",
  );

  const ginzanDefault = renderGinzanDay(null);
  expect(failures, count(block(ginzanDefault, "下午") ?? "", 'class="visit-mode-pair"') === 1, "Ginzan 下午 should have visit-mode tabs");
  expect(
    failures,
    !(block(ginzanDefault, "晚上") ?? "").includes("visit-mode-tabs") &&
      !(block(ginzanDefault, "晚上") ?? "").includes('role="tablist"') &&
      (block(ginzanDefault, "晚上") ?? "").includes("visit-mode-panel"),
    "Ginzan 晚上 should follow the afternoon mode and must not show 自行／報團 tabs",
  );
  expectTabs(failures, block(ginzanDefault, "下午"), "Ginzan default 下午", "tour", GINZAN_TOUR_ID);
  expect(failures, !ginzanDefault.includes("選項1") && !ginzanDefault.includes("選項2"), "Ginzan visit modes must not keep 選項1／選項2 cards");
  const ginzanDefaultAfternoonPanel = panelMeta(block(ginzanDefault, "下午"))?.html ?? "";
  const ginzanDefaultEveningPanel = panelMeta(block(ginzanDefault, "晚上"))?.html ?? "";
  expect(
    failures,
    ginzanDefaultAfternoonPanel.includes("15:10–15:30 集合，15:30 開出") && ginzanDefaultAfternoonPanel.includes("KKday 183402"),
    "Ginzan default tour afternoon should show the meetup and tour copy",
  );
  expect(
    failures,
    !ginzanDefaultAfternoonPanel.includes("可早於 12:45") &&
      !includesText(ginzanDefaultEveningPanel, "復路末班 19:30，車程約 10 分回大正ろまん館"),
    "Ginzan default tour must not also render the self-go village return timetable",
  );
  expect(failures, ginzanDefaultEveningPanel.includes("20:33") && ginzanDefaultEveningPanel.includes("不要趕 20:13"), "Ginzan default tour evening should keep the 20:33 return bus");
  expect(
    failures,
    !beforeFirstPeriod(ginzanDefault).includes("period-foods") &&
      !beforeFirstPeriod(ginzanDefault).includes("伊豆の華") &&
      !beforeFirstPeriod(ginzanDefault).includes("利久") &&
      !beforeFirstPeriod(ginzanDefault).includes("玉こんにゃく"),
    "Ginzan food must stay in afternoon/evening slots, not at the page top, after the visit-mode tab change",
  );
  expect(
    failures,
    block(ginzanDefault, "下午").includes("玉こんにゃく") &&
      block(ginzanDefault, "下午").includes("江戸屋") &&
      block(ginzanDefault, "晚上").includes("利久 西口本店") &&
      Boolean(block(ginzanDefault, "早上")) &&
      !(block(ginzanDefault, "早上") ?? "").includes("玉こんにゃく") &&
      !(block(ginzanDefault, "早上") ?? "").includes("伊豆の華") &&
      !(block(ginzanDefault, "早上") ?? "").includes("利久"),
    "Ginzan afternoon/evening food cards should remain in those periods; 早上 is 山寺 with no food cards",
  );

  const ginzanSelf = renderGinzanDay(GINZAN_SELF_ID);
  expectTabs(failures, block(ginzanSelf, "下午"), "Ginzan self 下午", "self", GINZAN_SELF_ID);
  expect(
    failures,
    !(block(ginzanSelf, "晚上") ?? "").includes("visit-mode-tabs") &&
      !(block(ginzanSelf, "晚上") ?? "").includes('role="tablist"'),
    "Ginzan self 晚上 must not show 自行／報團 tabs",
  );
  const ginzanSelfAfternoonPanel = panelMeta(block(ginzanSelf, "下午"))?.html ?? "";
  const ginzanSelfEveningPanel = panelMeta(block(ginzanSelf, "晚上"))?.html ?? "";
  expect(
    failures,
    includesText(ginzanSelfEveningPanel, "復路末班 19:30，車程約 10 分回大正ろまん館") &&
      !ginzanSelfAfternoonPanel.includes("15:10–15:30 集合，15:30 開出") &&
      !ginzanSelfAfternoonPanel.includes("東口集合，開出跟團"),
    "Ginzan saved self should show the self-go timetable and not leave the tour meetup itinerary",
  );
  expect(
    failures,
    includesText(ginzanSelfAfternoonPanel, "山交巴士來回（山形駅前↔大正ろまん館）") &&
      ginzanSelfAfternoonPanel.includes("官方接駁入村（往返）") &&
      !ginzanSelfAfternoonPanel.includes("KKday 183402 團費") &&
      !ginzanSelfAfternoonPanel.includes("團費") &&
      !ginzanSelfAfternoonPanel.includes("報團前往") &&
      !ginzanSelfAfternoonPanel.includes("銀山接駁巴士（團不含）") &&
      !ginzanSelfEveningPanel.includes("本日結算") &&
      !includesText(ginzanSelfEveningPanel, "山交巴士來回（山形駅前↔大正ろまん館）") &&
      !ginzanSelfEveningPanel.includes("官方接駁入村（往返）"),
    "Ginzan self afternoon should show only the self must-pay fares in the schedule, not the tour fees, and evening must not repeat them",
  );
  expect(
    failures,
    block(ginzanSelf, "下午").includes("玉こんにゃく") && block(ginzanSelf, "晚上").includes("利久 西口本店"),
    "Ginzan food cards should still render in 下午／晚上 after switching to self-go",
  );
  expect(
    failures,
    collapsedText(ginzanSelfAfternoonPanel).includes("上車山形駅前→途經山形駅西口→落車大正ろまん館") &&
      !includesText(ginzanSelfAfternoonPanel, "停車序") &&
      ginzanSelfAfternoonPanel.includes("stop-sequence"),
    "Ginzan self afternoon should show board / pass-through / alight roles on the 山交 outbound step",
  );
  expect(
    failures,
    collapsedText(ginzanSelfEveningPanel).includes("上車大正ろまん館→途經山形駅西口→落車山形駅前") &&
      !includesText(ginzanSelfEveningPanel, "停車序"),
    "Ginzan self evening should show the reverse 山交 stop sequence",
  );

  const ginzanTour = renderGinzanDay(GINZAN_TOUR_ID);
  expectTabs(failures, block(ginzanTour, "下午"), "Ginzan saved tour 下午", "tour", GINZAN_TOUR_ID);
  const ginzanSavedTourAfternoonPanel = panelMeta(block(ginzanTour, "下午"))?.html ?? "";
  const ginzanSavedTourEveningPanel = panelMeta(block(ginzanTour, "晚上"))?.html ?? "";
  expect(
    failures,
    ginzanSavedTourAfternoonPanel.includes("15:10–15:30 集合，15:30 開出") &&
      !includesText(ginzanSavedTourEveningPanel, "復路末班 19:30，車程約 10 分回大正ろまん館"),
    "Ginzan saved tour should keep only the tour itinerary",
  );
  expect(
    failures,
    ginzanSavedTourAfternoonPanel.includes("KKday 183402") &&
      !ginzanSavedTourAfternoonPanel.includes("KKday 183402 團費") &&
      !ginzanSavedTourAfternoonPanel.includes("團費") &&
      ginzanSavedTourAfternoonPanel.includes("銀山接駁巴士（團不含）") &&
      !ginzanSavedTourAfternoonPanel.includes("山交") &&
      !ginzanSavedTourAfternoonPanel.includes("stop-sequence") &&
      !includesText(ginzanSavedTourAfternoonPanel, "停車序") &&
      !ginzanSavedTourAfternoonPanel.includes("官方接駁入村（往返）") &&
      !ginzanSavedTourAfternoonPanel.includes("自行前往") &&
      !ginzanSavedTourEveningPanel.includes("本日結算") &&
      !ginzanSavedTourEveningPanel.includes("銀山接駁巴士（團不含）"),
    "Ginzan tour afternoon should show only the tour must-pay fares in the schedule, not self-go fares, and evening must not repeat them",
  );
  expect(
    failures,
    ginzanDefaultAfternoonPanel.includes("銀山接駁巴士（團不含）") &&
      ginzanDefaultAfternoonPanel.includes("KKday 183402") &&
      !ginzanDefaultAfternoonPanel.includes("自行前往") &&
      !ginzanDefaultAfternoonPanel.includes("山交") &&
      !ginzanDefaultAfternoonPanel.includes("官方接駁入村（往返）") &&
      !ginzanDefaultEveningPanel.includes("本日結算") &&
      !ginzanDefaultEveningPanel.includes("銀山接駁巴士（團不含）") &&
      (block(ginzanDefault, "早上") ?? "").includes("立石寺入山"),
    "Ginzan default tour must-pay should use the tour plan in morning/afternoon schedule, and evening must not repeat it",
  );

  return failures;
}
