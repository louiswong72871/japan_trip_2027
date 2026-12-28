import { type ReactElement, type ReactNode } from "react";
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
import { refs } from "../data/refs";
import { ConfirmationsProvider } from "../hooks/useConfirmations";
import { FoodPeriodsProvider } from "../hooks/useFoodPeriods";
import { SelectedOptionsProvider } from "../hooks/useSelectedOptions";
import { SelectedTimesProvider } from "../hooks/useSelectedTimes";
import { MoneyRecordProvider } from "../hooks/useMoneyRecord";
import { TodosProvider } from "../hooks/useTodos";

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

const DAYS: { name: string; node: ReactElement }[] = [
  { name: "Arrive", node: <ArriveDay /> },
  { name: "Ginzan", node: <GinzanDay /> },
  { name: "Fox", node: <FoxDay /> },
  { name: "Juhyo", node: <JuhyoDay /> },
  { name: "Donto", node: <DontoDay /> },
  { name: "Tokyo", node: <TokyoDay /> },
  { name: "Harry", node: <HarryDay /> },
  { name: "Kawagoe", node: <KawagoeDay /> },
  { name: "Depart", node: <DepartDay /> },
];

export function runSourceDialogChecks(): string[] {
  const failures: string[] = [];

  for (const day of DAYS) {
    const html = renderDay(day.node);
    if (day.name === "Arrive" && (!html.includes('aria-label="複製ひょうたん揚げ"') || !html.includes(">地圖</span>"))) {
      failures.push("Arrive needs a copy button for each dish and labelled maps");
    }
    if (day.name === "Harry" && !["data-ticket-id=\"harry\"", "data-ticket-id=\"sky\"", "複製バタービール", "複製蛙チョコ", "不能折返"].every(text => html.includes(text))) {
      failures.push("Harry needs inline tickets, copyable food and the Railway Shop warning");
    }
    if (/source-dialog-trigger|source-list|參考來源|（香港時間）|(?<!開賣)（日本時間）(?!開賣)|元日休/.test(html) || html.includes(refs.hkexpressCheckin.href) || html.includes(refs.abeHyotanSentabi.href)) {
      failures.push(day.name + " contains redundant references or labels");
    }
  }

  return failures;
}
