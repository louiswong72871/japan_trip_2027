import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BackToTop } from "./components/BackToTop";
import { Button } from "./components/Button";
import { DayPager } from "./components/DayPager";
import { DayTabs } from "./components/DayTabs";
import { ChecklistDialog, type ChecklistFocus } from "./components/ChecklistDialog";
import { IntroWipe } from "./components/IntroWipe";
import { ThemeToggle } from "./components/ThemeToggle";
import { countPendingTicketReminders } from "./data/ticketReminders";
import { DEFAULT_DAY, days, isDayId, type DayId } from "./data/pages";
import { dayViews } from "./days";
import { ConfirmationsProvider, useConfirmations } from "./hooks/useConfirmations";
import { SelectedOptionsProvider } from "./hooks/useSelectedOptions";
import { FoodPeriodsProvider } from "./hooks/useFoodPeriods";
import { SelectedTimesProvider } from "./hooks/useSelectedTimes";
import { TodosProvider } from "./hooks/useTodos";

function readHash(): DayId {
  if (typeof window === "undefined") {
    return DEFAULT_DAY;
  }
  const id = window.location.hash.replace(/^#/, "");
  return isDayId(id) ? id : DEFAULT_DAY;
}

function scrollDayLayoutToTop() {
  const layout = document.querySelector<HTMLElement>("[data-day-layout]");
  if (!layout) {
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: layout.getBoundingClientRect().top + window.scrollY,
    behavior: reduce ? "auto" : "smooth",
  });
}

function AppShell() {
  const [page, setPage] = useState<DayId>(readHash);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checklistFocus, setChecklistFocus] = useState<ChecklistFocus>("tickets");
  const { get } = useConfirmations();
  const pendingTickets = countPendingTicketReminders((id) => get(id).status);
  const DayView = dayViews[page];
  const shouldScroll = useRef(false);
  const shellRef = useRef<HTMLDivElement>(null);

  const openChecklist = useCallback((section: ChecklistFocus) => {
    setChecklistFocus(section);
    setChecklistOpen(true);
  }, []);

  const openPage = useCallback((id: DayId) => {
    shouldScroll.current = true;
    setPage(id);
    const hash = `#${id}`;
    if (window.location.hash !== hash) {
      window.history.pushState({ day: id }, "", hash);
    }
  }, []);

  useLayoutEffect(() => {
    if (!shouldScroll.current) {
      return;
    }
    shouldScroll.current = false;
    scrollDayLayoutToTop();
  }, [page]);

  useEffect(() => {
    const onHash = () => {
      shouldScroll.current = true;
      setPage(readHash());
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  const current = days.find((day) => day.id === page) ?? days[0];

  return (
    <>
      <IntroWipe targetRef={shellRef} />
      <div ref={shellRef} className="snow-paper min-h-dvh text-fg">
        <a
          href="#daily-tabs"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-[3px] focus:border-ink focus:bg-yellow focus:px-3 focus:py-2 focus:font-bold focus:text-ink focus:shadow-brutal"
        >
          跳至每日行程
        </a>
        <div data-day-layout className="flex min-h-dvh">
          <aside
            data-day-nav
            className="sticky top-0 z-20 flex h-dvh w-[4.75rem] shrink-0 flex-col border-r-[3px] border-border bg-card shadow-brutal md:w-60"
          >
            <div className="hidden px-4 py-5 md:block">
              <p className="flex items-center gap-2 text-xs font-semibold text-muted-fg">
                <span className="ornament-dots text-fg" aria-hidden="true" />
                仙台 · 藏王 · 東京
              </p>
              <h1 className="mt-2 font-serif text-lg leading-snug font-bold text-pretty">
                2027仙台冬旅計劃（可修訂）
              </h1>
            </div>
            <h1 className="sr-only md:hidden">2027仙台冬旅計劃（可修訂）</h1>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <DayTabs value={page} onChange={openPage} />
            </div>
            <div className="flex flex-col items-stretch gap-2.5 p-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:p-3">
              <Button
                variant="accent"
                aria-pressed={checklistOpen && checklistFocus === "tickets"}
                aria-haspopup="dialog"
                onClick={() => openChecklist("tickets")}
                className="ticket-reminder-btn w-full px-2 md:px-4"
              >
                <span className="md:hidden">購票</span>
                <span className="hidden md:inline">購票提醒</span>
                {pendingTickets > 0 ? (
                  <span className="ticket-reminder-count" aria-label={`尚有 ${pendingTickets} 項未確認`}>
                    {pendingTickets}
                  </span>
                ) : null}
              </Button>
              <Button
                variant="secondary"
                aria-pressed={checklistOpen && checklistFocus === "prep"}
                aria-haspopup="dialog"
                onClick={() => openChecklist("prep")}
                className="w-full px-2 md:px-4"
              >
                <span className="md:hidden">準備</span>
                <span className="hidden md:inline">出發準備</span>
              </Button>
              <span className="flex justify-center md:justify-start">
                <ThemeToggle />
              </span>
            </div>
          </aside>
          <section className="min-w-0 flex-1 bg-transparent">
            <main>
              <p className="sr-only">{current.label}</p>
              <DayView />
              <div className="mx-auto max-w-5xl px-4 pb-8 sm:px-10 sm:pb-12">
                <DayPager page={page} onChange={openPage} />
                <p className="mt-8 text-xs text-muted-fg">
                  此為行程計劃的視覺預覽，尚未公開部署。尚未下訂或待確認的項目會標示狀態，可在本機註記，不會代為購票或改訂。規劃原稿仍以畫布頁為準。
                </p>
              </div>
            </main>
          </section>
        </div>
        <ChecklistDialog
          open={checklistOpen}
          focus={checklistFocus}
          onClose={() => setChecklistOpen(false)}
          onJumpDay={openPage}
        />
        <BackToTop />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ConfirmationsProvider>
      <SelectedOptionsProvider>
        <SelectedTimesProvider>
          <FoodPeriodsProvider>
            <TodosProvider>
              <AppShell />
            </TodosProvider>
          </FoodPeriodsProvider>
        </SelectedTimesProvider>
      </SelectedOptionsProvider>
    </ConfirmationsProvider>
  );
}
