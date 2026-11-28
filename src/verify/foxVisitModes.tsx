import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ArriveDay } from "../days/ArriveDay";
import { FoxDay } from "../days/FoxDay";
import { GinzanDay } from "../days/GinzanDay";
import { SELECTED_OPTIONS_STORAGE_KEY } from "../data/selectedOptions";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { TodosProvider } from "../hooks/useTodos";

const FOX_VISIT_KEY = "fox:visit:fox-village";
const FOX_SELF_ID = "fox-self-transit";
const FOX_TOUR_ID = "fox-morning-kkday-23981";
const GINZAN_VISIT_KEY = "ginzan:visit:ginzan";
const GINZAN_SELF_ID = "ginzan-afternoon-highway-bus";
const GINZAN_TOUR_ID = "ginzan-tour-kkday-183402";

function providers(children: ReactNode) {
  return (
    <ConfirmationsProvider>
      <SelectedOptionsProvider>
        <SelectedTimesProvider>
          <FoodPeriodsProvider>
            <TodosProvider>{children}</TodosProvider>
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

export function renderFoxDay(selectedVisitId?: string | null): string {
  seedVisit(FOX_VISIT_KEY, selectedVisitId);
  return renderToStaticMarkup(providers(<FoxDay />));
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
  expect(failures, tabButton(section, selected).includes("visit-mode-tab-tick"), `${label} selected tab should show a tick`);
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

  const empty = renderFoxDay(null);
  const emptyPairs = count(empty, 'class="visit-mode-pair"');
  expect(failures, count(empty, "1/12 狐狸村") >= 1 || count(empty, "宮城藏王狐狸村") >= 1, "Fox day heading did not render");
  expect(failures, emptyPairs === 2, `expected 2 visit-mode tab groups (早上+下午), got ${emptyPairs}`);
  expect(failures, count(empty, "選項1") === 0 && count(empty, "選項2") === 0, "Fox visit modes must not keep 選項1／選項2 cards");
  expect(failures, count(empty, ">自行前往</h4>") === 0 && count(empty, ">報團前往</h4>") === 0, "Fox visit modes must use tabs, not option-card titles");
  expect(failures, !empty.includes("交通／條件提醒"), "Fox day should no longer render a 交通／條件提醒 section after transport alternatives were folded into main-line notes");

  for (const label of ["早上", "下午"] as const) {
    expectTabs(failures, block(empty, label), `Fox default ${label}`, "self", FOX_SELF_ID);
  }
  const foxDefaultMorningPanel = panelMeta(block(empty, "早上"))?.html ?? "";
  const foxDefaultAfternoonPanel = panelMeta(block(empty, "下午"))?.html ?? "";
  expect(failures, foxDefaultMorningPanel.includes("09:41") && foxDefaultMorningPanel.includes("やまびこ 132號"), "Fox default self morning should show the 09:41 shinkansen");
  expect(
    failures,
    !foxDefaultMorningPanel.includes("KKday 23981") && !foxDefaultMorningPanel.includes("尚未下訂"),
    "Fox default self must not also render the tour itinerary in the 早上 panel",
  );
  expect(
    failures,
    foxDefaultAfternoonPanel.includes("15:00 開、15:36 到（第 2 便／末班）") && foxDefaultAfternoonPanel.includes("やまびこ 143號"),
    "Fox default self afternoon should show the return buses and shinkansen",
  );
  expect(
    failures,
    !foxDefaultAfternoonPanel.includes("約 4.5 小時，送回出發點") && !foxDefaultAfternoonPanel.includes("KKday 23981"),
    "Fox default self must not also render the tour itinerary in the 下午 panel",
  );
  expect(
    failures,
    empty.includes('type="checkbox"') && empty.includes("09:41"),
    "Fox depart-time checkboxes should stay inline in the selected self itinerary",
  );
  expect(failures, !empty.includes(">出發班次</h4>"), "Fox depart-time checkboxes should not move into a side 出發班次 card");

  const tourHtml = renderFoxDay(FOX_TOUR_ID);
  for (const label of ["早上", "下午"] as const) {
    expectTabs(failures, block(tourHtml, label), `Fox tour ${label}`, "tour", FOX_TOUR_ID);
  }
  const foxTourMorningPanel = panelMeta(block(tourHtml, "早上"))?.html ?? "";
  const foxTourAfternoonPanel = panelMeta(block(tourHtml, "下午"))?.html ?? "";
  expect(
    failures,
    foxTourMorningPanel.includes("KKday 23981") &&
      foxTourMorningPanel.includes("尚未下訂") &&
      foxTourMorningPanel.includes("約 4.5 小時，送回出發點"),
    "Fox saved tour should show the KKday 23981 itinerary, unconfirmed note, and return copy in 早上",
  );
  expect(
    failures,
    !foxTourMorningPanel.includes("やまびこ 132號") && !foxTourAfternoonPanel.includes("15:00 開、15:36 到（第 2 便／末班）"),
    "Fox saved tour must not leave the self-go timetable in the 早上 or 下午 panels",
  );
  expect(failures, foxTourAfternoonPanel.includes("KKday 23981") && foxTourAfternoonPanel.includes("約 4.5 小時，送回出發點"), "Fox saved tour afternoon should still show the tour return copy");
  expect(failures, !block(tourHtml, "早上").includes("交通／條件提醒"), "Fox tour morning should not keep a 交通／條件提醒 section");

  const selfHtml = renderFoxDay(FOX_SELF_ID);
  for (const label of ["早上", "下午"] as const) {
    expectTabs(failures, block(selfHtml, label), `Fox saved self ${label}`, "self", FOX_SELF_ID);
  }
  const foxSavedSelfMorningPanel = panelMeta(block(selfHtml, "早上"))?.html ?? "";
  expect(failures, foxSavedSelfMorningPanel.includes("やまびこ 132號") && !foxSavedSelfMorningPanel.includes("KKday 23981"), "Fox saved self should keep the self timetable only");

  const ginzanDefault = renderGinzanDay(null);
  expect(failures, count(ginzanDefault, 'class="visit-mode-pair"') === 2, "Ginzan should have visit-mode tabs in 下午 and 晚上");
  expectTabs(failures, block(ginzanDefault, "下午"), "Ginzan default 下午", "tour", GINZAN_TOUR_ID);
  expectTabs(failures, block(ginzanDefault, "晚上"), "Ginzan default 晚上", "tour", GINZAN_TOUR_ID);
  expect(failures, !ginzanDefault.includes("選項1") && !ginzanDefault.includes("選項2"), "Ginzan visit modes must not keep 選項1／選項2 cards");
  const ginzanDefaultAfternoonPanel = panelMeta(block(ginzanDefault, "下午"))?.html ?? "";
  const ginzanDefaultEveningPanel = panelMeta(block(ginzanDefault, "晚上"))?.html ?? "";
  expect(
    failures,
    ginzanDefaultAfternoonPanel.includes("15:20 集合，15:30 開出") && ginzanDefaultAfternoonPanel.includes("KKday 183402"),
    "Ginzan default tour afternoon should show the meetup and tour copy",
  );
  expect(
    failures,
    !ginzanDefaultAfternoonPanel.includes("可早於 12:45") &&
      !ginzanDefaultEveningPanel.includes("復路末班 19:30，車程約 10 分回大正ろまん館"),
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
      block(ginzanDefault, "下午").includes("伊豆の華") &&
      block(ginzanDefault, "晚上").includes("利久 西口本店") &&
      !block(ginzanDefault, "早上"),
    "Ginzan afternoon/evening food cards should remain in those periods, with no 早上 heading",
  );

  const ginzanSelf = renderGinzanDay(GINZAN_SELF_ID);
  expectTabs(failures, block(ginzanSelf, "下午"), "Ginzan self 下午", "self", GINZAN_SELF_ID);
  expectTabs(failures, block(ginzanSelf, "晚上"), "Ginzan self 晚上", "self", GINZAN_SELF_ID);
  const ginzanSelfAfternoonPanel = panelMeta(block(ginzanSelf, "下午"))?.html ?? "";
  const ginzanSelfEveningPanel = panelMeta(block(ginzanSelf, "晚上"))?.html ?? "";
  expect(
    failures,
    ginzanSelfEveningPanel.includes("復路末班 19:30，車程約 10 分回大正ろまん館") &&
      !ginzanSelfAfternoonPanel.includes("15:20 集合，15:30 開出") &&
      !ginzanSelfAfternoonPanel.includes("東口集合，開出跟團"),
    "Ginzan saved self should show the self-go timetable and not leave the tour meetup itinerary",
  );
  expect(
    failures,
    block(ginzanSelf, "下午").includes("玉こんにゃく") && block(ginzanSelf, "晚上").includes("利久 西口本店"),
    "Ginzan food cards should still render in 下午／晚上 after switching to self-go",
  );

  const ginzanTour = renderGinzanDay(GINZAN_TOUR_ID);
  expectTabs(failures, block(ginzanTour, "下午"), "Ginzan saved tour 下午", "tour", GINZAN_TOUR_ID);
  const ginzanSavedTourAfternoonPanel = panelMeta(block(ginzanTour, "下午"))?.html ?? "";
  const ginzanSavedTourEveningPanel = panelMeta(block(ginzanTour, "晚上"))?.html ?? "";
  expect(
    failures,
    ginzanSavedTourAfternoonPanel.includes("15:20 集合，15:30 開出") &&
      !ginzanSavedTourEveningPanel.includes("復路末班 19:30，車程約 10 分回大正ろまん館"),
    "Ginzan saved tour should keep only the tour itinerary",
  );

  return failures;
}
