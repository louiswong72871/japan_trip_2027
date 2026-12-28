import { useDesktopDayNav } from "./hooks/useDesktopDayNav";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BackToTop } from "./components/BackToTop";
import { DayTabs } from "./components/DayTabs";
import { IconChevronLeft, IconChevronRight, IconClose } from "./components/icons";
import { PeriodNav } from "./components/PeriodNav";
import { DayGuide, GuideIcon, type GuideMode } from "./components/DayGuide";
import { TicketDialog } from "./components/TicketDialog";
import { PrepDialog } from "./components/PrepDialog";
import { MoneyRecordDialog } from "./components/DayMustPay";
import { TravelogueDialog } from "./components/TravelogueDialog";
import { FoodOverviewDialog } from "./components/FoodOverviewDialog";
import { DEFAULT_DAY, days, isDayId, type DayId } from "./data/pages";
import { dayViews } from "./days";
import { ConfirmationsProvider } from "./hooks/useConfirmations";
import { SelectedOptionsProvider } from "./hooks/useSelectedOptions";
import { FoodPeriodsProvider } from "./hooks/useFoodPeriods";
import { SelectedTimesProvider } from "./hooks/useSelectedTimes";
import { MoneyRecordProvider, useMoneyRecord } from "./hooks/useMoneyRecord";
import { TodosProvider } from "./hooks/useTodos";
import {
  EDGE_ZONE_PX,
  closeDragTranslate,
  openDragTranslate,
  resolveCloseCommit,
  resolveOpenCommit,
  shouldStartOpenGesture,
  targetIsScrollableHorizontally,
} from "./nav/edgeSwipe";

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
  // t381 fix: the day layout is the scrolling container (bottom dock sits outside it).
  layout.scrollTop = 0;
}


function AppShell() {
  const [page, setPage] = useState<DayId>(readHash);
  const [prepOpen, setPrepOpen] = useState(false);
  const [traveloguesOpen, setTraveloguesOpen] = useState(false);
  const [foodOverviewOpen, setFoodOverviewOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDesktopNav = useDesktopDayNav();
  const menuRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuOrigin = useRef<HTMLButtonElement | null>(null);
  const restoreMenuFocusRef = useRef(false);
  const money = useMoneyRecord();
  const DayView = dayViews[page];
  const shouldScroll = useRef(false);
  const [guide, setGuide] = useState<GuideMode | null>(null);
  const [tickets, setTickets] = useState(false);
  const shortcuts = (["提醒", "重點"] as const).map(mode => (
    <button key={mode} type="button" aria-haspopup="dialog" onClick={() => {
      closeMenu(true);
      setGuide(mode);
    }}>
      {isDesktopNav && <GuideIcon mode={mode} />}{isDesktopNav ? "行程" + mode : mode}
    </button>
  ));

  const closeMenu = useCallback((restoreFocus = true) => {
    restoreMenuFocusRef.current = restoreFocus && menuRef.current?.dataset.open === "true";
    setMenuOpen(false);
  }, []);

  const openMenu = useCallback((origin?: HTMLButtonElement) => {
    menuOrigin.current = origin ?? menuToggleRef.current;
    restoreMenuFocusRef.current = true;
    setMenuOpen(true);
  }, []);


  const openPrep = useCallback(() => {
    closeMenu(false);
    setTraveloguesOpen(false);
    setFoodOverviewOpen(false);
    money.close();
    setPrepOpen(true);
  }, [closeMenu, money]);

  const openTravelogues = useCallback(() => {
    closeMenu(false);
    setPrepOpen(false);
    setFoodOverviewOpen(false);
    money.close();
    setTraveloguesOpen(true);
  }, [closeMenu, money]);

  const openFoodOverview = useCallback(() => {
    closeMenu(false);
    setPrepOpen(false);
    setTraveloguesOpen(false);
    money.close();
    setFoodOverviewOpen(true);
  }, [closeMenu, money]);

  const openPage = useCallback((id: DayId) => {
    shouldScroll.current = true;
    setPage(id);
    const hash = `#${id}`;
    if (window.location.hash !== hash) {
      window.history.pushState({ day: id }, "", hash);
    }
    closeMenu(true);
  }, [closeMenu]);

  useLayoutEffect(() => {
    if (!shouldScroll.current) {
      return;
    }
    shouldScroll.current = false;
    scrollDayLayoutToTop();
    // Re-apply after paint: swapping the day can move the scroll position again.
    let frames = 0;
    let frame = 0;
    const again = () => {
      scrollDayLayoutToTop();
      frames += 1;
      if (frames < 3) {
        frame = requestAnimationFrame(again);
      }
    };
    frame = requestAnimationFrame(again);
    return () => cancelAnimationFrame(frame);
  }, [page]);

  useEffect(() => {
    const onHash = () => {
      shouldScroll.current = true;
      setGuide(null);
      setTickets(false);
      setPage(readHash());
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);


  const overlayOpen = menuOpen && !isDesktopNav;
  useEffect(() => { if (isDesktopNav) setMenuOpen(false); }, [isDesktopNav]);

  useEffect(() => {
    if (!overlayOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) {
        return;
      }
      const unique = [
        ...menuRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
      ].filter((node) => node.tabIndex >= 0);
      if (unique.length === 0) {
        return;
      }
      const first = unique[0];
      const last = unique[unique.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !menuRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !menuRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [overlayOpen, closeMenu]);

  useLayoutEffect(() => {
    if (!overlayOpen) {
      if (restoreMenuFocusRef.current) (menuOrigin.current ?? menuToggleRef.current)?.focus({ preventScroll: true });
      restoreMenuFocusRef.current = false;
      return;
    }
    const root = menuRef.current;
    const selected = root?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    (selected ?? root?.querySelector<HTMLElement>("button, a[href]"))?.focus();
  }, [overlayOpen]);

  useEffect(() => {
    if (isDesktopNav) {
      return;
    }

    type Mode = "open" | "close";
    let mode: Mode | null = null;
    let startX = 0;
    let startY = 0;
    let active = false;
    let locked = false;
    let drawerWidth = 0;

    const nav = () => menuRef.current;

    const clearDrag = () => {
      const el = nav();
      if (!el) {
        return;
      }
      el.removeAttribute("data-dragging");
      el.style.removeProperty("--day-nav-drag-x");
    };

    const setDrag = (pct: number) => {
      const el = nav();
      if (!el) {
        return;
      }
      el.setAttribute("data-dragging", "true");
      el.style.setProperty("--day-nav-drag-x", `${pct}%`);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        return;
      }
      const touch = event.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      active = false;
      locked = false;
      mode = null;
      drawerWidth = nav()?.getBoundingClientRect().width || Math.min(336, window.innerWidth - 36);

      if (overlayOpen) {
        const el = nav();
        if (el && el.contains(event.target as Node)) {
          mode = "close";
        }
        return;
      }

      if (targetIsScrollableHorizontally(event.target)) {
        return;
      }
      if (shouldStartOpenGesture(touch.clientX, EDGE_ZONE_PX)) {
        mode = "open";
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!mode || event.touches.length !== 1) {
        return;
      }
      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!locked) {
        const ax = Math.abs(dx);
        const ay = Math.abs(dy);
        if (ax < 8 && ay < 8) {
          return;
        }
        if (ay > ax) {
          mode = null;
          clearDrag();
          return;
        }
        if (mode === "open" && dx < 0) {
          mode = null;
          clearDrag();
          return;
        }
        if (mode === "close" && dx > 0) {
          mode = null;
          clearDrag();
          return;
        }
        locked = true;
        active = true;
      }

      if (!active) {
        return;
      }

      if (mode === "open") {
        setDrag(openDragTranslate(dx, drawerWidth));
        if (dx > 12) {
          event.preventDefault();
        }
        return;
      }

      setDrag(closeDragTranslate(dx, drawerWidth));
      if (dx < -12) {
        event.preventDefault();
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!mode) {
        return;
      }
      const touch = event.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      const wasActive = active;
      const finishedMode = mode;
      mode = null;
      active = false;
      locked = false;
      clearDrag();

      if (!wasActive) {
        return;
      }

      if (finishedMode === "open" && resolveOpenCommit(dx, dy)) {
        openMenu();
        return;
      }
      if (finishedMode === "close" && resolveCloseCommit(dx, dy)) {
        closeMenu(true);
      }
    };

    const onTouchCancel = () => {
      mode = null;
      active = false;
      locked = false;
      clearDrag();
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
      clearDrag();
    };
  }, [isDesktopNav, overlayOpen, openMenu, closeMenu]);

  const tools = [
    { label: "購票提醒", short: "購票", open: () => { closeMenu(true); setTickets(true); } },
    { label: "食物總覽", short: "美食", open: openFoodOverview },
    { label: "出發準備", short: "準備", open: openPrep },
    { label: "參考遊記", short: "遊記", open: openTravelogues },
  ].map(({ label, short, open }) => (
    <button key={label} type="button" className="day-menu-action-btn" aria-label={label}
      aria-haspopup="dialog" onClick={open}>{isDesktopNav ? label : short}</button>
  ));
  const current = days.find((day) => day.id === page) ?? days[0];
  const dayIndex = days.findIndex((day) => day.id === page);
  const prevDay = dayIndex > 0 ? days[dayIndex - 1] : null;
  const nextDay = dayIndex >= 0 && dayIndex < days.length - 1 ? days[dayIndex + 1] : null;

  return (
    <>
      <div className="snow-paper winter-trip min-h-dvh text-fg">
        <a
          href="#daily-tabs"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
          onClick={(event) => {
            event.preventDefault();
            openMenu();
            queueMicrotask(() => document.getElementById(`tab-${page}`)?.focus());
          }}
        >
          跳至每日行程
        </a>
        <div data-day-layout className="flex min-h-dvh flex-col">
          {overlayOpen ? (
            <div
              className="day-menu-backdrop"
              onClick={() => closeMenu(true)}
              aria-hidden="true"
            />
          ) : null}
          <aside
            ref={menuRef}
            id="day-menu"
            data-day-nav
            data-open={overlayOpen ? "true" : undefined}
            className="day-nav"
            role={overlayOpen ? "dialog" : undefined}
            aria-modal={overlayOpen ? true : undefined}
            aria-labelledby="day-menu-title"
          >
              <div className="day-menu-header">
                <div className="min-w-0">
                  <p className="day-menu-kicker">
                    <span className="ornament-dots text-fg" aria-hidden="true" />
                    仙台 · 藏王 · 東京
                  </p>
                  <h1 id="day-menu-title" className="day-menu-title">
                    2027 冬日行程
                  </h1>
                </div>
                <button
                  type="button"
                  className="day-menu-close"
                  aria-label="關閉日期選單"
                  onClick={() => closeMenu(true)}
                >
                  <IconClose width={20} height={20} />
                </button>
              </div>
              <div className="day-menu-days">
                <DayTabs value={page} onChange={openPage} />
              </div>
              {isDesktopNav && <div className="day-menu-actions">{tools}</div>}
          </aside>
          <section inert={overlayOpen} className="min-w-0 flex-1 bg-transparent">
            <div className="trip-header">
            <div className="day-sticky-bar" data-day-sticky>
              <button
                type="button"
                className="day-sticky-arrow"
                aria-label={prevDay ? `上一天　${prevDay.label}` : "上一天"}
                disabled={!prevDay}
                onClick={() => {
                  if (prevDay) {
                    openPage(prevDay.id);
                  }
                }}
              >
                <IconChevronLeft width={24} height={24} />
              </button>
              <button ref={menuToggleRef} type="button" className="day-sticky-current" aria-live="polite"
                aria-controls="day-menu" aria-haspopup={isDesktopNav ? undefined : "dialog"}
                onClick={event => {
                  if (!isDesktopNav) openMenu(event.currentTarget);
                  else document.getElementById("tab-" + page)?.focus();
                }}>
                <span className="day-sticky-date font-latin">{current.label.split(" ")[0]}（{current.weekday}）</span>
                <span className="day-sticky-name">
                  {current.label.slice((current.label.split(" ")[0] ?? "").length).trim()}
                </span>
                <span aria-hidden="true" className="date-caret">⌄</span>
              </button>
              <button
                type="button"
                className="day-sticky-arrow"
                aria-label={nextDay ? `下一天　${nextDay.label}` : "下一天"}
                disabled={!nextDay}
                onClick={() => {
                  if (nextDay) {
                    openPage(nextDay.id);
                  }
                }}
              >
                <IconChevronRight width={24} height={24} />
              </button>
            </div>
            {isDesktopNav ? (
              <div className="guide-shortcuts header-highlights">{shortcuts}</div>
            ) : <PeriodNav day={page} />}
            </div>
            <main data-day={current.id}>
              <p className="sr-only">{current.label}</p>
              {!isDesktopNav && (
                <nav className="mobile-dates" aria-label="切換日期">
                  {days.map(day => (
                    <button type="button" key={day.id} aria-current={page === day.id ? "page" : undefined}
                      aria-label={"（" + day.weekday + "）" + day.label} onClick={() => openPage(day.id)}>
                      {day.label.split(" ")[0]}（{day.weekday}）
                    </button>
                  ))}
                </nav>
              )}
              <DayView />
            </main>
          </section>
          <DayGuide day={current} mode={guide} onOpen={setGuide} onClose={() => setGuide(null)} />
        </div>
        <TicketDialog open={tickets} onClose={() => setTickets(false)} onJumpDay={openPage} />
        <MoneyRecordDialog onJumpDay={openPage} />
        <PrepDialog open={prepOpen} onClose={() => setPrepOpen(false)} />
        <TravelogueDialog
          open={traveloguesOpen}
          onClose={() => setTraveloguesOpen(false)}
          onJumpDay={openPage}
        />
        <FoodOverviewDialog
          open={foodOverviewOpen}
          onJumpDay={openPage}
          onClose={() => setFoodOverviewOpen(false)}
        />
        <nav className="trip-dock" aria-label="行程工具" inert={overlayOpen}>
          {shortcuts}
          {!isDesktopNav && tools}
        </nav>
        {!overlayOpen && <BackToTop />}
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
              <MoneyRecordProvider>
                <AppShell />
              </MoneyRecordProvider>
            </TodosProvider>
          </FoodPeriodsProvider>
        </SelectedTimesProvider>
      </SelectedOptionsProvider>
    </ConfirmationsProvider>
  );
}
