import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ArriveDay } from "../days/ArriveDay";
import { DepartDay } from "../days/DepartDay";
import { DontoDay } from "../days/DontoDay";
import { FoxDay } from "../days/FoxDay";
import { GinzanDay } from "../days/GinzanDay";
import { HarryDay } from "../days/HarryDay";
import { JuhyoDay } from "../days/JuhyoDay";
import { KawagoeDay } from "../days/KawagoeDay";
import { TokyoDay } from "../days/TokyoDay";
import { listTicketReminders } from "../data/ticketReminders";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { MoneyRecordProvider } from "../hooks/useMoneyRecord";
import { TodosProvider } from "../hooks/useTodos";
import { includesText } from "./visibleText";
import { SELECTED_OPTIONS_STORAGE_KEY } from "../data/selectedOptions";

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

function renderDay(node: ReactNode): string {
  return renderToStaticMarkup(providers(node));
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

function beforeFirstPeriod(html: string): string {
  const at = html.indexOf('class="period-block"');
  return at < 0 ? html : html.slice(0, at);
}

function block(html: string, label: string): string | undefined {
  return extractPeriodBlocks(html).find((period) => period.label === label)?.html;
}


function hasConfirmCardTitle(html: string, label: string): boolean {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(
    `class="confirm-card-title"[^>]*>\\s*(?:<a[^>]*>)?${escaped}`,
  ).test(html);
}

function expect(failures: string[], condition: boolean, message: string) {
  if (!condition) {
    failures.push(message);
  }
}

export function runFoodPeriodPlacementChecks(): string[] {
  const failures: string[] = [];

  const ginzan = renderDay(<GinzanDay />);
  const ginzanOrder = extractPeriodBlocks(ginzan).map((period) => period.label);
  const ginzanMorning = block(ginzan, "早上") ?? "";
  const ginzanAfternoon = block(ginzan, "下午") ?? "";
  const ginzanEvening = block(ginzan, "晚上") ?? "";
  expect(
    failures,
    ginzanOrder.join("→") === "早上→下午→晚上",
    `Ginzan period order should be 早上→下午→晚上 (山寺 morning), got ${ginzanOrder.join("→") || "(none)"}`,
  );
  expect(
    failures,
    !ginzan.includes("喜助駅前中央本店午餐") &&
      !ginzan.includes("12:15 前離店") &&
      !ginzan.includes("出發前可到西口徒歩 5 分的喜助"),
    "Ginzan must cancel the old pre-departure 喜助 lunch claim, not just relabel the period",
  );
  expect(
    failures,
    ginzanMorning.includes("立石寺") &&
      !ginzanMorning.includes("period-foods") &&
      !ginzanMorning.includes("玉こんにゃく") &&
      !ginzanMorning.includes("伊豆の華") &&
      !ginzanMorning.includes("利久"),
    "Ginzan 早上 is 山寺 itinerary and must not hold restaurant/food cards",
  );
  expect(
    failures,
    !ginzan.includes("夜景／點燈不保證") &&
      ginzanAfternoon.includes("玉こんにゃく") &&
      !ginzan.includes("伊豆の華") &&
      ginzanAfternoon.includes("江戸屋") &&
      ginzanAfternoon.includes('data-kind="goods"') &&
      ginzanAfternoon.includes("S-PAL 2F"),
    "Ginzan afternoon must show nearby snack/restaurant cards as full-width checkable food cards",
  );
  expect(
    failures,
    !ginzanAfternoon.includes("利久") && !ginzanEvening.includes("玉こんにゃく"),
    "Ginzan must not put return-city dinner in the afternoon or Yamagata snacks in the evening",
  );
  expect(
    failures,
    ginzanEvening.includes("仙台駅西口") &&
      ginzanEvening.includes("利久 西口本店") &&
      ginzanEvening.includes('data-kind="restaurant"') &&
      ginzanEvening.includes("21:41"),
    "Ginzan evening must show the feasible Sendai dinner suggestion as a full-width checkable restaurant card",
  );
  expect(
    failures,
    !beforeFirstPeriod(ginzan).includes("period-foods") &&
      !beforeFirstPeriod(ginzan).includes("伊豆の華") &&
      !beforeFirstPeriod(ginzan).includes("利久") &&
      !beforeFirstPeriod(ginzan).includes("玉こんにゃく"),
    "Ginzan restaurants and food must not appear at the page top, before the first period heading",
  );
  expect(failures, !ginzan.includes("food-banner-section"), "Ginzan must not revive the page-top food-banner-section");

  const arrive = renderDay(<ArriveDay />);
  const arriveOrder = extractPeriodBlocks(arrive).map((period) => period.label);
  const arriveAfternoon = block(arrive, "下午") ?? "";
  const arriveEvening = block(arrive, "晚上") ?? "";
  const arriveMorning = block(arrive, "早上") ?? "";
  expect(
    failures,
    arriveOrder.join("→") === "早上→下午→晚上",
    `Arrive period order should be 早上→下午→晚上, got ${arriveOrder.join("→")}`,
  );
  expect(
    failures,
    arriveAfternoon.includes("抵仙台機場") &&
      arriveAfternoon.includes('data-stop-title="仙台駅"') && includesText(arriveAfternoon, "仙台機場乘アクセス線") &&
      arriveAfternoon.includes("リッチモンドホテルプレミア仙台駅前 · 入住") &&
      !arriveAfternoon.includes("period-foods") &&
      !arriveAfternoon.includes("food-banner-list") &&
      !arriveAfternoon.includes("ずんだシェイク") &&
      !arriveAfternoon.includes("喜久福") &&
      !arriveAfternoon.includes("萩の月") &&
      arriveAfternoon.includes("ひょうたん揚げ"),
    "Arrive 下午 keeps the arrival itinerary and must not repeat evening foods as 可吃／可買 cards",
  );
  expect(
    failures,
    arriveEvening.includes("ずんだシェイク") &&
      arriveEvening.includes("喜久福") &&
      arriveEvening.includes("萩の月") &&
      !arriveEvening.includes('data-stop-title="阿部蒲鉾店本店') &&
      arriveEvening.includes("毛豆奶昔") && arriveEvening.includes("附近餐廳") &&
      arriveEvening.indexOf("味太助本店 · 晚餐") < arriveEvening.indexOf("ずんだ茶寮 · 仙台駅"),
    "Arrive 晚上 should keep ずんだ／喜久福／萩の月 in the evening timeline",
  );
  expect(
    failures,
    !arriveEvening.includes("period-foods") && !arriveEvening.includes("food-banner-list"),
    "Arrive 晚上 must not also render those timeline foods as 可吃／可買 cards",
  );
  expect(
    failures,
    arriveEvening.includes("signature-food") && arriveEvening.includes("厚切牛舌定食"),
    "Arrive 晚上 signature dishes should render in signature-food containers",
  );
  expect(
    failures,
    !beforeFirstPeriod(arrive).includes("ずんだ") && !beforeFirstPeriod(arrive).includes("period-foods"),
    "Arrive food must not appear before the first period heading",
  );
  expect(
    failures,
    arriveEvening.includes("restaurant-options-grid") &&
      arriveEvening.includes("たんや善治郎 仙台駅前本店") &&
      arriveEvening.includes("味の牛たん喜助 駅前中央本店") &&
      (arriveEvening.match(/data-kind="restaurant"/g)?.length ?? 0) >= 2,
    "Arrive evening restaurant alternatives should render as full-width restaurant cards",
  );
  expect(
    failures,
    !arriveMorning.includes("period-trip-tabs") &&
      !arriveAfternoon.includes("period-trip-tabs") &&
      !arrive.includes("period-trip-tabs") &&
      !arriveMorning.includes("restaurant-options-grid"),
    "Arrive day should have no period trip tabs; morning must not use a restaurant grid",
  );
  expect(
    failures,
    !arrive.includes(">出發班次</h4>"),
    "Arrive must not portal depart times into a separate 出發班次 column",
  );

  const fox = renderDay(<FoxDay />);
  const foxAfternoon = block(fox, "下午") ?? "";
  const foxMorning = block(fox, "早上") ?? "";
  expect(
    failures,
    foxMorning.includes("午餐｜松島かき小屋 MATSU") && foxAfternoon.includes("喜久福／萩の月"),
    "Fox 1/12 daytime keeps oysters in the morning and station souvenirs in the afternoon",
  );
  expect(failures, !fox.includes("food-banner-section"), "Fox must not revive the page-top food-banner-section");
  expect(
    failures,
    foxAfternoon.includes("food-banner-list") && !foxAfternoon.includes("restaurant-options-grid"),
    "Fox souvenir goods should stay checkable in the single-column goods list, not the restaurant grid",
  );

  const foxEvening = block(fox, "晚上") ?? "";
  const foxEveningSupplementAt = foxEvening.indexOf('class="period-supplements"');
  const foxEveningMain = foxEveningSupplementAt < 0 ? foxEvening : foxEvening.slice(0, foxEveningSupplementAt);
  const foxEveningSupplement = foxEveningSupplementAt < 0 ? "" : foxEvening.slice(foxEveningSupplementAt);
  expect(
    failures,
    foxEveningMain.includes("せり草庵吃芹鍋") &&
      foxEveningSupplement.includes("たんや善治郎 仙台駅前本店") &&
      foxEveningSupplement.includes("ブランドーム本店"),
    "Fox 晚上 keeps せり草庵 as main dinner, with 善治郎 and 閣 ブランドーム本店 as evening supplements",
  );
  expect(
    failures,
    foxEveningSupplement.includes("牛たん料理 閣 ブランドーム本店") &&
      foxEveningSupplement.includes("炙燒薄切牛舌") &&
      !foxEveningMain.includes("ブランドーム") &&
      foxEveningSupplement.includes("たんタタキ"),
    "Fox evening 閣 ブランドーム本店 backup card (fox-evening-kaku) stays in the 晚上 supplement, not the main timeline",
  );

  const tokyo = renderDay(<TokyoDay />);
  const tokyoMorning = block(tokyo, "早上") ?? "";
  expect(failures, (tokyoMorning.match(/data-stop-title="三井アウトレットパーク 仙台港"/g) ?? []).length === 1 &&
    tokyoMorning.includes("中野栄駅步行 10 分") && tokyoMorning.includes("購物約 39 分"), "Outlet walk and shopping share one destination");
  expect(failures, ["14:28–14:55", "−18 分", "+20 分"].every(text => arriveAfternoon.includes(text)), "Compare airport trains by arrival time");
  expect(failures, includesText(tokyoMorning, "仙台駅至東京駅") && tokyoMorning.includes("轉乘 31 分") &&
    tokyoMorning.includes("8 站 18 分") && tokyoMorning.includes("3 站 97 分") && tokyoMorning.includes("離開 Outlet"),
    "Sendai Port rail route retains the departure deadline, stop counts and connection window");
  const tokyoEvening = block(tokyo, "晚上") ?? "";
  expect(
    failures,
    tokyoEvening.includes("まい泉") && tokyoEvening.includes("ヒレかつサンド") && tokyoEvening.includes("period-foods"),
    "Tokyo まい泉 must render in the evening period",
  );
  expect(
    failures,
    !beforeFirstPeriod(tokyo).includes("まい泉") && !beforeFirstPeriod(tokyo).includes("period-foods"),
    "Tokyo food must not appear at the page top",
  );

  const harry = renderDay(<HarryDay />);
  const harryEvening = block(harry, "晚上") ?? "";
  const harryMorning = block(harry, "早上") ?? "";
  expect(
    failures,
    harryEvening.includes("松栄") && harryEvening.includes("period-foods") && harryEvening.includes('data-kind="restaurant"'),
    "Harry 松栄 must render as an evening restaurant suggestion",
  );
  expect(
    failures,
    !harryMorning.includes("松栄") && !beforeFirstPeriod(harry).includes("松栄"),
    "Harry 松栄 must not appear in the morning or at the page top",
  );

  const depart = renderDay(<DepartDay />);
  const departMorning = block(depart, "早上") ?? "";
  expect(
    failures,
    departMorning.includes("大黒家") && departMorning.includes("海老天丼") && departMorning.includes("period-foods"),
    "Depart 大黒家 must render in the morning Asakusa slot, not as a page-top banner",
  );
  expect(
    failures,
    !beforeFirstPeriod(depart).includes("大黒家") && !beforeFirstPeriod(depart).includes("period-foods"),
    "Depart food must not appear at the page top",
  );

  const tokyoAfternoon = block(tokyo, "下午") ?? "";
  const departAfternoon = block(depart, "下午") ?? "";

  const teamlabCard = "teamLab Planets 官網日時票";
  const skyCard = "SHIBUYA SKY 日時指定券";
  expect(
    failures,
    !beforeFirstPeriod(tokyo).includes("day-top-alerts") &&
      !hasConfirmCardTitle(tokyo, teamlabCard) &&
      !hasConfirmCardTitle(tokyo, "1/15 はやぶさ指定席 e票") &&
      !hasConfirmCardTitle(tokyo, "東京住宿（大山駅南口 Airbnb）") &&
      tokyoAfternoon.includes("官網日時指定預購") &&
      tokyo.includes("2026-12-15 10:00開賣") &&
      tokyo.includes("Airbnb 福田") && !tokyo.includes("大山町14-10") &&
      !tokyo.includes("交通／條件提醒"),
    "Tokyo day page has no 確認／否決 cards; afternoon tabs/timeline keep teamLab booking notes, and hayabusa/Airbnb notes stay in itinerary steps",
  );
  expect(
    failures,
    !tokyo.includes("tokyo-afternoon-luggage-teamlab") &&
      !tokyo.includes("tokyo-afternoon-teamlab-17") &&
      !tokyo.includes(">先寄行李") &&
      tokyoAfternoon.includes("東京鐵塔") &&
      tokyoAfternoon.includes("KITTE"),
    "Tokyo 1/15 afternoon alts are KITTE and 東京鐵塔 only; luggage and 改 1/17 tabs are gone",
  );
  expect(
    failures,
    (block(tokyo, "晚上") ?? "").includes("SHIBUYA SKY") &&
      (block(tokyo, "晚上") ?? "").includes("ILLUMILIA") &&
      (block(tokyo, "晚上") ?? "").includes("鐵塔夜景"),
    "Tokyo 1/15 evening alts include SHIBUYA SKY, ILLUMILIA, and 鐵塔夜景",
  );
  expect(
    failures,
    (block(harry, "晚上") ?? "").includes("丸の内燈飾") &&
      (block(harry, "晚上") ?? "").includes("ILLUMILIA") &&
      (block(harry, "晚上") ?? "").includes("鐵塔夜景"),
    "Harry 1/16 evening alts match the shared set: 丸の内、ILLUMILIA、鐵塔夜景",
  );
  expect(
    failures,
    tokyo.includes("/food/maisen-hirekatsu"),
    "Tokyo ヒレかつサンド MustBuy wires the local food photo",
  );
  expect(
    failures,
    !beforeFirstPeriod(harry).includes("day-top-alerts") &&
      !hasConfirmCardTitle(harry, "哈利波特影城官方 Standard 票") &&
      !hasConfirmCardTitle(harry, skyCard) &&
      harryEvening.includes("日時指定券") &&
      harryMorning.includes("已訂票") && harryMorning.includes("戶外寄物櫃") &&
      !harry.includes("大箱先留在住宿") && !harry.includes("建議預購 09:00") &&
      harryMorning.includes("入場參觀") && harryMorning.includes('data-ticket-id="harry"') && harryEvening.includes('data-ticket-id="sky"') &&
      !harry.includes("交通／條件提醒"),
    "Harry and SKY confirmations belong in their respective timeline periods",
  );
  expect(
    failures,
    !beforeFirstPeriod(depart).includes("day-top-alerts") &&
      !hasConfirmCardTitle(depart, "1/18 Skyliner 時刻與取位") &&
      !hasConfirmCardTitle(depart, "東京住宿（大山駅南口 Airbnb）") &&
      departAfternoon.includes("Skyliner 時刻表") &&
      departAfternoon.includes("全車指定席，要先取位") &&
      departAfternoon.includes("現行平日表") &&
      !depart.includes("出發前再對") &&
      !depart.includes("交通／條件提醒"),
    "Depart day page has no 確認／否決 cards; Skyliner selectable times stay on the afternoon timeline and 出發前再對 is removed",
  );

  const kawagoe = renderDay(<KawagoeDay />);
  expect(failures, kawagoe.includes("23:44–00:24") && kawagoe.includes("+181 分"), "Midnight arrival compares to 21:23 the preceding evening");
  expect(
    failures,
    !beforeFirstPeriod(kawagoe).includes("day-top-alerts") &&
      !hasConfirmCardTitle(kawagoe, teamlabCard) &&
      !hasConfirmCardTitle(kawagoe, skyCard) &&
      kawagoe.includes('data-ticket-id="ghibli"') &&
      kawagoe.includes('data-ticket-id="sumo"') &&
      !kawagoe.includes("交通／條件提醒"),
    "Kawagoe keeps optional sumo and Ghibli ticket checks in the timeline",
  );
  expect(
    failures,
    !kawagoe.includes("若改 1/17 看初場所") && !kawagoe.includes("若已決定 1/17 去ジブリ"),
    "Kawagoe 紀錄 must hide sumo and Ghibli todos even if stored days still include tokyo17",
  );

  const busCard = "1/11 高速巴士時刻";
  expect(
    failures,
    !hasConfirmCardTitle(ginzan, busCard) &&
      !hasConfirmCardTitle(ginzan, "KKday 183402 銀山溫泉夜景半日遊") &&
      !beforeFirstPeriod(ginzan).includes("下訂 1/11 KKday 183402") &&
      !beforeFirstPeriod(ginzan).includes("出發前再對 1/11 高速巴士時刻") &&
      ginzanAfternoon.includes("KKday 183402") &&
      ginzan.includes("土日祝高速巴士時刻"),
    "Ginzan day page has no bus/KKday 確認／否決 cards; tour tabs and timeline keep official bus link and KKday itinerary",
  );

  const juhyo = renderDay(<JuhyoDay />);
  const juhyoTransportCard = "1/13 樹冰交通";
  const juhyoBefore = beforeFirstPeriod(juhyo);
  expect(
    failures,
    (block(juhyo, "早上") ?? "").includes("出發前要查") &&
      !juhyoBefore.includes("不保證看到完整樹冰") &&
      (block(juhyo, "早上") ?? "").includes("確認樹冰來回交通"),
    "Juhyo 出發前要查 is in the morning without the 不保證 Callout; 樹冰 紀錄 todo remains when 樹冰 is selected",
  );
  expect(
    failures,
    !hasConfirmCardTitle(juhyo, juhyoTransportCard) && !juhyo.includes(juhyoTransportCard),
    "Juhyo no longer shows the 樹冰交通 confirm card",
  );
  expect(
    failures,
    includesText(juhyo, "06:10–07:17 · 67 分 · 高速巴士") &&
      includesText(juhyo, "07:40–08:20 · 40 分 · Z90") &&
      includesText(juhyo, "16:20–17:05 · 45 分 · C2"),
    "Juhyo itinerary keeps highway bus / Z90 / C2 transport steps",
  );
  expect(
    failures,
    !juhyo.includes("交通／條件提醒"),
    "Juhyo must not render a 交通／條件提醒 section",
  );

  const donto = renderDay(<DontoDay />);
  for (const [day, html] of Object.entries({ arrive, ginzan, fox, juhyo, donto, tokyo, harry, kawagoe, depart })) {
    const stops = html.match(/<li [^>]*data-timeline-node[^>]*>/g) ?? [];
    expect(failures, stops.length > 0 && stops.every(stop => /data-stop-title="[^"]+"/.test(stop)
      && stop.includes("data-stop-time=")), day + " exposes each stop to the highlights list");
    const highlights = stops.filter(stop => stop.includes('data-highlight="true"'));
    expect(failures, highlights.length > 0 && highlights.length < stops.length,
      day + " shows a curated subset of stops");
    const ledger = html.indexOf('class="day-ledger"');
    expect(failures, ledger > html.lastIndexOf('class="period-block"') && html.includes('<section class="day-ledger"'),
      day + " shows an open ledger after the timeline");
  }
  expect(
    failures,
    !beforeFirstPeriod(fox).includes("day-top-alerts") &&
      !hasConfirmCardTitle(fox, "1/12 MATSU 午餐訂位") &&
      !fox.includes("交通／條件提醒"),
    "Fox day page has no MATSU 確認／否決 card; oyster notes stay in the timeline",
  );
  expect(
    failures,
    !hasConfirmCardTitle(donto, "1/14 狐狸村交通") &&
      !hasConfirmCardTitle(donto, "1/14 松焚祭時刻與臨時交通") &&
      donto.includes("松焚祭") &&
      donto.includes("狐狸村") &&
      !donto.includes("交通／條件提醒"),
    "Donto day page has no fox-transport/donto-traffic 確認／否決 cards; fox and festival notes stay in the timeline",
  );
  const dontoMorning = block(donto, "早上") ?? "";
  const dontoAfternoon = block(donto, "下午") ?? "";
  expect(
    failures,
    includesText(dontoMorning, "仙台駅乘新幹線") &&
      includesText(dontoMorning, "狐狸村") &&
      includesText(dontoAfternoon, "狐狸村官方賣店グッズ") &&
      !includesText(dontoMorning, "松島かき小屋 MATSU"),
    "Donto 1/14 daytime keeps fox village as the main timeline, with グッズ in 下午",
  );
  if (typeof window !== "undefined") {
    const key = SELECTED_OPTIONS_STORAGE_KEY;
    const previous = window.localStorage.getItem(key);
    try {
      for (const [dayId, option, page, heading] of [
        ["ginzan", "ginzan-morning-kajo-short", <GinzanDay />, "仙山線往山寺"],
        ["fox", "fox-morning-asaichi", <FoxDay />, "仙石線至松島海岸"],
        ["tokyo17", "tokyo17-morning-kura-town", <KawagoeDay />, "大山至川越"],
        ["tokyo17", "tokyo17-morning-studio", <KawagoeDay />, "大山至豊島園"],
        ["depart", "depart-morning-shisui-outlet", <DepartDay />, "バスターミナル東京八重洲"],
      ] as const) {
        window.localStorage.setItem(key, JSON.stringify({ [dayId + ":早上"]: option }));
        const headingHtml = renderDay(page).match(/class="period-heading-route"[^>]*>(.*?)<\/p>/)?.[1] ?? "";
        expect(failures, includesText(headingHtml, heading), option + " keeps the correct morning direction");
      }
      window.localStorage.setItem(key, JSON.stringify({ "fox:下午": "fox-afternoon-matsushima-walk" }));
      const walk = block(renderDay(<FoxDay />), "下午") ?? "";
      expect(failures, walk.includes("松島海岸駅乘仙石線") && walk.includes("仙台駅盒裝伴手禮"), "Matsushima walk retains the train and shopping");
      for (const afternoon of ["__main__", "tokyo17-afternoon-kurazato", "tokyo17-afternoon-teamlab"]) {
        window.localStorage.setItem(key, JSON.stringify({ "tokyo17:早上": "tokyo17-morning-kura-town", "tokyo17:下午": afternoon }));
        const page = renderDay(<KawagoeDay />);
        const night = block(page, "晚上") ?? "";
        expect(failures, !!block(page, "下午") && night.includes("大山住宿") &&
          night.includes("teamLab 步行") === afternoon.endsWith("teamlab") &&
          night.includes("data-stop-title=\"小江戸蔵里") === (afternoon === "__main__"), afternoon + " connects old town to the correct return");
      }
      for (const route of ["outlet-bus", "outlet-taxi", "skip-outlet"]) {
        window.localStorage.setItem(key, JSON.stringify({ "tokyo:早上": "tokyo-morning-" + route }));
        const morning = block(renderDay(<TokyoDay />), "早上") ?? "";
        expect(failures, ["已選", "退房", "仙台駅至東京駅", "はやぶさ16號", "Airbnb 福田"].every(text => includesText(morning, text)),
          route + " must keep checkout, train and accommodation");
        expect(failures, !morning.includes("退房前取齊行李") &&
          (morning.match(/data-stop-title="東京駅"/g) ?? []).length === 1 &&
          morning.includes(route === "outlet-bus" ? "轉乘 31 分" : route === "outlet-taxi" ? "只剩 10 分" : "有 70 分") &&
          (route === "outlet-bus" || !morning.includes("11:39")), route + " uses its own connection window");
      }
      for (const [route, expected, excluded] of [
        ["juhyo-weather-onsen-town", "共同浴場", "山頂看樹冰"],
        ["juhyo-weather-east-direct", "山頂看樹冰", "共同浴場"],
      ]) {
        window.localStorage.setItem(key, JSON.stringify({ "juhyo:早上": route }));
        const page = renderDay(<JuhyoDay />);
        const highlights = (page.match(/<li [^>]*data-highlight="true"[^>]*>/g) ?? []).join(" ");
        expect(failures, highlights.includes(expected) && !highlights.includes(excluded)
          && highlights.includes("善治郎") && !block(page, "下午"), route + " keeps only the selected itinerary and dinner");
      }
      window.localStorage.setItem(key, JSON.stringify({ "tokyo:下午": "tokyo-afternoon-kitte-garden" }));
      const night = block(renderDay(<TokyoDay />), "晚上") ?? "";
      expect(failures, !night.includes("豐洲駅") && !night.includes("KITTEガーデン</h3>") && night.includes("まい泉"),
        "KITTE afternoon must skip the Toyosu transfer and repeat visit, keeping the shopping deadline");
      window.localStorage.setItem(key, JSON.stringify({ "tokyo17:早上": "tokyo17-morning-studio" }));
      const studio = renderDay(<KawagoeDay />);
      expect(failures, !harry.includes("1/17 Standard") && includesText(studio, "豊島園回大山住宿") && !block(studio, "晚上"),
        "The Jan 17 studio alternative must replace the Kawagoe itinerary through the return trip");
    } finally {
      if (previous === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, previous);
    }
  }
  const foxAsaichiMorning = (() => {
    if (typeof window === "undefined") return "";
    window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify({ "fox:早上": "fox-morning-asaichi" }));
    const html = block(renderDay(<FoxDay />), "早上") ?? "";
    window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
    return html;
  })();
  expect(
    failures,
    includesText(foxMorning, "朝市短停") &&
      includesText(foxMorning, "09:38 酒店出發") &&
      includesText(foxMorning, "午餐｜松島かき小屋 MATSU") &&
      !includesText(foxMorning, "出發前短停仙台朝市，再去松島蠔"),
    "Fox 1/12 早上 keeps 仙石線→MATSU as the main timeline, with 朝市短停 offered as a period trip tab",
  );
  expect(
    failures,
    includesText(foxAsaichiMorning, "出發前短停仙台朝市，再去松島蠔") &&
      includesText(foxAsaichiMorning, "仙台朝市短停") &&
      includesText(foxAsaichiMorning, "あおば通駅乘仙石線") &&
      includesText(foxAsaichiMorning, "午餐｜松島かき小屋 MATSU"),
    "Fox 1/12 早上 朝市短停 tab (fox-morning-asaichi) runs 酒店→仙台朝市短停→仙石線→MATSU",
  );
  expect(
    failures,
    !hasConfirmCardTitle(arrive, "去程與回程航班") &&
      !hasConfirmCardTitle(arrive, "仙台酒店 1/10–15") &&
      !arrive.includes("day-top-alerts"),
    "Arrive day page has no flights/hotel 確認／否決 cards",
  );
  for (const morning of [foxMorning, foxAsaichiMorning]) {
    expect(failures, includesText(morning, "09:56–10:37") && includesText(morning, "11:00 已訂位") && !morning.includes("11:30–12:30"), "Both Matsushima routes must arrive before the booked lunch");
  }
  const dayPages = [arrive, ginzan, fox, tokyo, harry, depart, kawagoe, juhyo, donto];
  expect(
    failures,
    dayPages.every(
      (html) =>
        !html.includes("退房前取齊行李") && html.includes("data-day-money-records") &&
        !html.includes('<details class="day-ledger"') &&
        !html.includes("新增這天的待辦") &&
        !html.includes('aria-label="新增這天的待辦"'),
    ),
    "every day omits generic reminders and has an open ledger, without an add-todo field",
  );

  const tickets = listTicketReminders(new Date("2026-11-27T13:52:00+08:00"));
  const ticketIds = tickets.map((item) => item.item.confirmationId);
  expect(
    failures,
    ticketIds.join(",") === "sumo,ghibli,hayabusa,sky,kkday-183402,teamlab,return-skyliner" && !ticketIds.includes("harry"),
    `ticket reminders must stay in verified sale-time order, got ${ticketIds.join(",")}`,
  );
  expect(
    failures,
    tickets.find((item) => item.item.confirmationId === "hayabusa")?.whenLabel.includes("2026-12-15 10:00") === true &&
      tickets.find((item) => item.item.confirmationId === "sky")?.whenLabel.includes("2027-01-02 00:00") === true,
    "ticket reminder clocks must keep Japan time and the Hong Kong equivalent, including the 1/2 00:00 JST date rollover",
  );

  function foodCardAround(html: string, needle: string): string {
    let from = 0;
    while (from < html.length) {
      const at = html.indexOf(needle, from);
      if (at < 0) {
        return "";
      }
      const start = html.lastIndexOf("<article", at);
      const end = html.indexOf("</article>", at);
      if (start >= 0 && end >= 0 && start < at) {
        const card = html.slice(start, end + "</article>".length);
        if (card.includes("food-banner")) {
          return card;
        }
      }
      from = at + needle.length;
    }
    return "";
  }

  const ginzanPhotos = [
    {
      period: ginzanAfternoon,
      item: "玉こんにゃく",
      src: "/food/tama-konnyaku.png",
      note: "不是丹野",
    },
    {
      period: ginzanAfternoon,
      item: "胡桃餅菓子",
      src: "/food/kurumi-mochi.png",
      note: "不是江戸屋",
    },
    {
      period: ginzanEvening,
      item: "利久 西口本店",
      src: "/food/sendai-gyutan.png",
      note: "不是利久",
    },
  ];

  for (const photo of ginzanPhotos) {
    const card = foodCardAround(photo.period, photo.item);
    expect(
      failures,
      Boolean(card) && card.includes('data-has-photo="true"'),
      `Ginzan card for ${photo.item} must render a local food photo`,
    );
    expect(
      failures,
      card.includes(`src="${photo.src}"`) && card.includes('type="image/webp"'),
      `Ginzan card for ${photo.item} must use local PNG ${photo.src} with a webp source`,
    );
    expect(
      failures,
      !/<img\b[^>]*\bsrc="https?:\/\//.test(card),
      `Ginzan card for ${photo.item} must not hotlink a remote image`,
    );
    expect(
      failures,
      !card.includes("參考圖") && !card.includes("photo-caption") && !card.includes(photo.note),
      `Ginzan card for ${photo.item} must not show a 參考圖 caption (${photo.note})`,
    );
  }

  return failures;
}
