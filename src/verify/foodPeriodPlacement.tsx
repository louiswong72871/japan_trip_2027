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
    ginzanOrder[0] === "下午" && !ginzanOrder.includes("早上"),
    `Ginzan first period must be 下午 and must not invent a 早上 heading for restaurants, got ${ginzanOrder.join("→") || "(none)"}`,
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
    ginzanMorning === "",
    "Ginzan must not render a 早上 period for restaurants or food",
  );
  expect(
    failures,
    ginzanAfternoon.includes("period-foods") &&
      ginzanAfternoon.includes("玉こんにゃく") &&
      ginzanAfternoon.includes("伊豆の華") &&
      ginzanAfternoon.includes("江戸屋") &&
      ginzanAfternoon.includes('data-kind="restaurant"') &&
      ginzanAfternoon.includes("food-banner-list"),
    "Ginzan afternoon must show nearby snack/restaurant cards as full-width checkable food cards",
  );
  expect(
    failures,
    !ginzanAfternoon.includes("利久") && !ginzanEvening.includes("玉こんにゃく"),
    "Ginzan must not put return-city dinner in the afternoon or Yamagata snacks in the evening",
  );
  expect(
    failures,
    ginzanEvening.includes("period-foods") &&
      ginzanEvening.includes("利久 西口本店") &&
      ginzanEvening.includes('data-kind="restaurant"') &&
      ginzanEvening.includes("food-banner-list"),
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
      includesText(arriveAfternoon, "アクセス線往仙台站") &&
      arriveAfternoon.includes("西口步行至酒店入住") &&
      !arriveAfternoon.includes("period-foods") &&
      !arriveAfternoon.includes("food-banner-list") &&
      !arriveAfternoon.includes("ずんだシェイク") &&
      !arriveAfternoon.includes("喜久福") &&
      !arriveAfternoon.includes("萩の月") &&
      !arriveAfternoon.includes("ひょうたん揚げ"),
    "Arrive 下午 keeps the arrival itinerary and must not repeat evening foods as 可吃／可買 cards",
  );
  expect(
    failures,
    arriveEvening.includes("ずんだシェイク") &&
      arriveEvening.includes("喜久福") &&
      arriveEvening.includes("萩の月") &&
      arriveEvening.includes("ひょうたん揚げ"),
    "Arrive 晚上 should keep ずんだ／喜久福／萩の月／ひょうたん揚げ in the evening timeline",
  );
  expect(
    failures,
    !arriveEvening.includes("period-foods") && !arriveEvening.includes("food-banner-list"),
    "Arrive 晚上 must not also render those timeline foods as 可吃／可買 cards",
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
    foxAfternoon.includes("狐狸村官方賣店グッズ") && foxAfternoon.includes("period-foods"),
    "Fox グッズ must render inside the 下午 period",
  );
  expect(
    failures,
    !foxMorning.includes("狐狸村官方賣店グッズ") && !beforeFirstPeriod(fox).includes("グッズ"),
    "Fox グッズ must not appear in 早上 or before the first period heading",
  );
  expect(failures, !fox.includes("food-banner-section"), "Fox must not revive the page-top food-banner-section");
  expect(
    failures,
    foxAfternoon.includes("food-banner-list") && !foxAfternoon.includes("restaurant-options-grid"),
    "Fox souvenir goods should stay checkable in the single-column goods list, not the restaurant grid",
  );

  const tokyo = renderDay(<TokyoDay />);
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
    beforeFirstPeriod(tokyo).includes("day-top-alerts") &&
      beforeFirstPeriod(tokyo).includes("1/15 はやぶさ指定席 e票") &&
      !hasConfirmCardTitle(beforeFirstPeriod(tokyo), teamlabCard) &&
      hasConfirmCardTitle(tokyoAfternoon, teamlabCard) &&
      tokyoAfternoon.includes("官網日時指定預購") &&
      !tokyo.includes("交通／條件提醒"),
    "Tokyo hayabusa stays in day-top alerts; teamLab confirmation sits inside the selected afternoon activity, not as a day-level reminder",
  );
  expect(
    failures,
    beforeFirstPeriod(harry).includes("哈利波特影城官方 Standard 票") &&
      !hasConfirmCardTitle(beforeFirstPeriod(harry), skyCard) &&
      hasConfirmCardTitle(harryEvening, skyCard) &&
      harryEvening.includes("日時指定券") &&
      !harry.includes("交通／條件提醒"),
    "Harry Studio ticket stays in day-top alerts; SHIBUYA SKY confirmation sits inside the selected evening activity",
  );
  expect(
    failures,
    !beforeFirstPeriod(depart).includes("1/18 Skyliner 時刻與取位") &&
      departAfternoon.includes("1/18 Skyliner 時刻與取位") &&
      departAfternoon.includes("Skyliner 時刻表") &&
      !depart.includes("交通／條件提醒"),
    "Depart Skyliner confirmation sits inside the selected 浅草寺 afternoon panel, with no leftover reminder heading",
  );

  const kawagoe = renderDay(<KawagoeDay />);
  expect(
    failures,
    !beforeFirstPeriod(kawagoe).includes("day-top-alerts") &&
      !kawagoe.includes("1/17 ジブリ美術館") &&
      !kawagoe.includes("1/17 初場所") &&
      !kawagoe.includes("交通／條件提醒"),
    "Kawagoe no longer shows optional sumo/Ghibli/teamLab/SKY tickets as day-level alerts; those options are gone or only appear inside the selected activity",
  );
  expect(
    failures,
    !kawagoe.includes("若改 1/17 看初場所") && !kawagoe.includes("若已決定 1/17 去ジブリ"),
    "Kawagoe 紀錄 must hide sumo and Ghibli todos even if stored days still include tokyo17",
  );

  const busCard = "1/11 高速巴士時刻";
  expect(
    failures,
    !hasConfirmCardTitle(beforeFirstPeriod(ginzan), busCard) &&
      !beforeFirstPeriod(ginzan).includes("下訂 1/11 KKday 183402") &&
      !beforeFirstPeriod(ginzan).includes("出發前再對 1/11 高速巴士時刻") &&
      hasConfirmCardTitle(ginzanAfternoon, busCard) &&
      ginzanAfternoon.includes("KKday 183402"),
    "Ginzan bus-time confirm sits inside the selected visit-mode panel; KKday and bus11 todos stay off day 紀錄",
  );

  const juhyo = renderDay(<JuhyoDay />);
  const juhyoMorning = block(juhyo, "早上") ?? "";
  const juhyoTransportCard = "1/13 樹冰交通";
  expect(
    failures,
    beforeFirstPeriod(juhyo).includes("出發前要查") &&
      !beforeFirstPeriod(juhyo).includes("不保證看到完整樹冰") &&
      !hasConfirmCardTitle(beforeFirstPeriod(juhyo), juhyoTransportCard) &&
      hasConfirmCardTitle(juhyoMorning, juhyoTransportCard) &&
      beforeFirstPeriod(juhyo).includes("樹冰定於 1/13 日間自行，交通尚未安排") &&
      !juhyo.includes("交通／條件提醒"),
    "Juhyo transport confirm sits inside the selected 樹冰 morning panel; 出發前要查 stays day-level without the 不保證 Callout; 樹冰 紀錄 todo remains when 樹冰 is selected",
  );

  const donto = renderDay(<DontoDay />);
  const dayPages = [arrive, ginzan, fox, tokyo, harry, depart, kawagoe, juhyo, donto];
  expect(
    failures,
    dayPages.every(
      (html) =>
        html.includes(">紀錄</h3>") &&
        !html.includes("新增這天的待辦") &&
        !html.includes('aria-label="新增這天的待辦"'),
    ),
    "every day 紀錄 block keeps its heading and planned items, without an add-todo field",
  );

  const tickets = listTicketReminders(new Date("2026-11-27T13:52:00+08:00"));
  const ticketIds = tickets.map((item) => item.item.confirmationId);
  expect(
    failures,
    ticketIds.join(",") === "harry,sumo,ghibli,hayabusa,sky,kkday-183402,teamlab,return-skyliner",
    `ticket reminders must stay in verified sale-time order, got ${ticketIds.join(",")}`,
  );
  expect(
    failures,
    tickets.find((item) => item.item.confirmationId === "hayabusa")?.whenLabel.includes("2026-12-15 10:00（日本時間）") === true &&
      tickets.find((item) => item.item.confirmationId === "sky")?.whenLabel.includes("2027-01-01 23:00（香港時間）") === true,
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
      item: "揚げ茄子おろしそば",
      src: "/food/oroshi-soba.png",
      note: "不是伊豆の華",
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
