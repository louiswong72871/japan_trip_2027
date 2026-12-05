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

function expect(failures: string[], condition: boolean, message: string) {
  if (!condition) {
    failures.push(message);
  }
}

const DAYS: { name: string; node: ReactElement; sampleTitle: string; sampleHref: string }[] = [
  { name: "Arrive", node: <ArriveDay />, sampleTitle: refs.hkexpressCheckin.title, sampleHref: refs.hkexpressCheckin.href },
  { name: "Ginzan", node: <GinzanDay />, sampleTitle: refs.kkday.title, sampleHref: refs.kkday.href },
  { name: "Fox", node: <FoxDay />, sampleTitle: refs.foxHome.title, sampleHref: refs.foxHome.href },
  { name: "Juhyo", node: <JuhyoDay />, sampleTitle: refs.juhyo.title, sampleHref: refs.juhyo.href },
  { name: "Donto", node: <DontoDay />, sampleTitle: refs.koha.title, sampleHref: refs.koha.href },
  { name: "Tokyo", node: <TokyoDay />, sampleTitle: refs.ekiTicket.title, sampleHref: refs.ekiTicket.href },
  { name: "Harry", node: <HarryDay />, sampleTitle: refs.studioTickets.title, sampleHref: refs.studioTickets.href },
  { name: "Kawagoe", node: <KawagoeDay />, sampleTitle: refs.tojoLine.title, sampleHref: refs.tojoLine.href },
  { name: "Depart", node: <DepartDay />, sampleTitle: refs.skylinerFares.title, sampleHref: refs.skylinerFares.href },
];

export function runSourceDialogChecks(): string[] {
  const failures: string[] = [];

  for (const day of DAYS) {
    const html = renderDay(day.node);
    const outside = htmlOutsideDialogs(html);
    const dialog = dialogMarkup(html);

    expect(
      failures,
      outside.includes("source-dialog-trigger") && outside.includes("參考來源"),
      `${day.name} must show a compact 參考來源 control outside the dialog`,
    );
    expect(
      failures,
      !outside.includes("source-list") && !outside.includes("sources-heading"),
      `${day.name} must not keep the 參考來源 list in the main page body`,
    );
    expect(
      failures,
      dialog.includes("nb-modal") &&
        dialog.includes("參考來源") &&
        dialog.includes("關閉") &&
        dialog.includes("source-list") &&
        dialog.includes(day.sampleTitle) &&
        dialog.includes(day.sampleHref),
      `${day.name} 參考來源 dialog must keep the existing source titles and URLs, with 關閉`,
    );
  }

  return failures;
}
