import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { markStations, STATION_CLASS } from "../components/Station";
import {
  SELECTED_OPTIONS_STORAGE_KEY,
  selectedOptionSlotKey,
  selectedVisitKey,
} from "../data/selectedOptions";
import { ArriveDay } from "../days/ArriveDay";
import { DepartDay } from "../days/DepartDay";
import { DontoDay } from "../days/DontoDay";
import { FoxDay } from "../days/FoxDay";
import { GinzanDay } from "../days/GinzanDay";
import { KawagoeDay } from "../days/KawagoeDay";
import { TokyoDay } from "../days/TokyoDay";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { MoneyRecordProvider } from "../hooks/useMoneyRecord";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { TodosProvider } from "../hooks/useTodos";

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

function renderDay(node: ReactNode, options: Record<string, string> = {}): string {
  if (typeof window !== "undefined") {
    if (Object.keys(options).length > 0) {
      window.localStorage.setItem(SELECTED_OPTIONS_STORAGE_KEY, JSON.stringify(options));
    } else {
      window.localStorage.removeItem(SELECTED_OPTIONS_STORAGE_KEY);
    }
  }
  return renderToStaticMarkup(providers(node));
}

function htmlOf(text: string): string {
  return renderToStaticMarkup(<>{markStations(text)}</>);
}

function stationMark(name: string): string {
  return `<span class="${STATION_CLASS}">${name}</span>`;
}

function hasStationMark(html: string, name: string): boolean {
  return html.includes(stationMark(name));
}

function expect(failures: string[], condition: boolean, message: string) {
  if (!condition) {
    failures.push(message);
  }
}

export function runStationMarkChecks(): string[] {
  const failures: string[] = [];

  expect(
    failures,
    htmlOf("沙田市中心巴士總站候車").includes(stationMark("沙田市中心巴士總站")),
    "markStations wraps 沙田市中心巴士總站",
  );
  expect(
    failures,
    htmlOf("アクセス線往仙台站").includes(stationMark("仙台站")) &&
      htmlOf("仙台駅 2F 買喜久福").includes(stationMark("仙台駅")),
    "markStations wraps 仙台站 / 仙台駅",
  );
  expect(
    failures,
    htmlOf("高速巴士往山形駅前").includes(stationMark("山形駅前")) &&
      htmlOf("大正ろまん館轉官方接駁").includes(stationMark("大正ろまん館")),
    "markStations wraps 山形駅前 and 大正ろまん館 as stops",
  );
  expect(
    failures,
    htmlOf("仙台駅 3F ずんだ小径店").includes(stationMark("仙台駅")) &&
      htmlOf("仙台駅 3F ずんだ小径店").includes("ずんだ小径店"),
    "a shop located in a station still marks the station name when it is written separately",
  );

  const shopSamples = [
    "たんや善治郎 仙台駅前本店吃牛舌",
    "たんや善治郎駅前本店",
    "味の牛たん喜助 駅前中央本店",
    "リッチモンドホテルプレミア仙台駅前",
    "かき松島こうは 松島海岸駅前店",
    "ずんだ茶寮 松島海岸駅店",
    "ずんだ茶寮 仙台駅ずんだ小径店",
    "牛たん炭焼 利久 西口本店",
    "利久 西口本店",
  ];
  for (const sample of shopSamples) {
    expect(
      failures,
      htmlOf(sample) === sample,
      `shop or hotel name stays unmarked: ${sample}`,
    );
  }

  expect(
    failures,
    htmlOf("由大山住宿出發至森林公園駅").includes(stationMark("森林公園駅")) &&
      !htmlOf("由大山住宿出發至森林公園駅").includes(stationMark("大山")),
    "住宿出發 copy marks 森林公園駅 but not the bare place name 大山",
  );
  expect(
    failures,
    htmlOf("香港國際機場 T2 出發") === "香港國際機場 T2 出發" &&
      htmlOf("抵仙台機場") === "抵仙台機場" &&
      htmlOf("直行巴士往成田空港第2ターミナル") === "直行巴士往成田空港第2ターミナル" &&
      htmlOf("跟指示往仙台空港駅").includes(stationMark("仙台空港駅")),
    "airport terminals stay unmarked; 仙台空港駅 is marked as a rail station",
  );
  expect(failures, htmlOf("122番") === "122番", "22番 does not match inside a longer number");

  const arrive = renderDay(<ArriveDay />);
  expect(
    failures,
    hasStationMark(arrive, "沙田市中心巴士總站"),
    "Arrive day marks 沙田市中心巴士總站",
  );
  expect(
    failures,
    hasStationMark(arrive, "仙台站") || hasStationMark(arrive, "仙台駅"),
    "Arrive day marks 仙台站 or 仙台駅",
  );
  expect(failures, hasStationMark(arrive, "仙台空港駅"), "Arrive day marks 仙台空港駅");
  expect(
    failures,
    arrive.includes("たんや善治郎 仙台駅前本店"),
    "Arrive day leaves たんや善治郎 仙台駅前本店 as one unmarked shop name",
  );
  expect(
    failures,
    arrive.includes("味の牛たん喜助 駅前中央本店"),
    "Arrive day leaves 味の牛たん喜助 駅前中央本店 unmarked",
  );

  const ginzan = renderDay(<GinzanDay />, {
    [selectedVisitKey("ginzan", "ginzan")]: "ginzan-afternoon-highway-bus",
  });
  expect(failures, hasStationMark(ginzan, "山形駅前"), "Ginzan day marks 山形駅前");
  expect(failures, hasStationMark(ginzan, "山形駅西口"), "Ginzan day marks 山形駅西口");
  expect(failures, hasStationMark(ginzan, "大正ろまん館"), "Ginzan day marks 大正ろまん館 as a bus stop");
  expect(failures, !ginzan.includes("停車序"), "Ginzan self-go copy no longer uses 停車序");
  expect(
    failures,
    ginzan.includes("利久 西口本店"),
    "Ginzan day leaves 利久 西口本店 unmarked",
  );
  expect(failures, hasStationMark(ginzan, "山寺駅") || hasStationMark(ginzan, "22番"), "Ginzan day marks 山寺駅 or 22番");

  const tokyo = renderDay(<TokyoDay />);
  expect(failures, hasStationMark(tokyo, "東京駅"), "Tokyo day marks 東京駅");
  expect(failures, hasStationMark(tokyo, "大山駅"), "Tokyo day marks 大山駅");
  expect(
    failures,
    tokyo.includes(stationMark("仙台駅")) && tokyo.includes('class="period-heading-route"') &&
      /class="period-heading-route"[^>]*>[\s\S]*?<span class="station-name">仙台駅<\/span>[\s\S]*?<span class="station-name">東京駅<\/span>/.test(
        tokyo,
      ),
    "Tokyo morning route marks 仙台駅 and 東京駅",
  );

  const kawagoe = renderDay(<KawagoeDay />);
  expect(failures, hasStationMark(kawagoe, "大山駅"), "Kawagoe day marks 大山駅");
  expect(failures, hasStationMark(kawagoe, "川越駅"), "Kawagoe day marks 川越駅");
  const kawagoeForest = renderDay(<KawagoeDay />, {
    [selectedOptionSlotKey("tokyo17", "早上")]: "tokyo17-morning-shinrin",
  });
  expect(failures, hasStationMark(kawagoeForest, "森林公園駅"), "Kawagoe forest-park option marks 森林公園駅");

  const fox = renderDay(<FoxDay />);
  expect(failures, hasStationMark(fox, "松島海岸駅"), "Fox day marks 松島海岸駅 after oyster swap");

  const donto = renderDay(<DontoDay />);
  expect(failures, hasStationMark(donto, "白石蔵王駅"), "Donto day marks 白石蔵王駅 after fox swap");
  expect(
    failures,
    fox.includes("ずんだ茶寮 松島海岸駅店"),
    "Fox day leaves ずんだ茶寮 松島海岸駅店 unmarked",
  );

  const depart = renderDay(<DepartDay />);
  expect(failures, hasStationMark(depart, "浅草駅"), "Depart day marks 浅草駅");
  const departOutlet = renderDay(<DepartDay />, {
    [selectedOptionSlotKey("depart", "早上")]: "depart-morning-shisui-outlet",
  });
  expect(
    failures,
    hasStationMark(departOutlet, "バスターミナル東京八重洲"),
    "Depart outlet option marks バスターミナル東京八重洲",
  );
  expect(
    failures,
    !hasStationMark(depart, "成田空港第2ターミナル") &&
      !hasStationMark(depart, "成田第2航廈") &&
      depart.includes("成田第2航廈"),
    "Depart day does not mark the airport terminal as a station",
  );

  return failures;
}
