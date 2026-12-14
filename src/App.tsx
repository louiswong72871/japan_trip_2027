import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BackToTop } from "./components/BackToTop";
import { DayPager } from "./components/DayPager";
import { DayTabs } from "./components/DayTabs";
import { IconClose, IconMenu } from "./components/icons";
import { IntroWipe } from "./components/IntroWipe";
import { PrepDialog } from "./components/PrepDialog";
import { MoneyRecordDialog } from "./components/DayMustPay";
import { TicketDialog } from "./components/TicketDialog";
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

const DAY_NAV_DESKTOP = "(min-width: 64rem)";
const DESKTOP_NAV_STORAGE_KEY = "sendai-2027-desktop-nav-open";

function readDesktopNavOpen(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  try {
    const raw = window.localStorage.getItem(DESKTOP_NAV_STORAGE_KEY);
    if (raw === "false") {
      return false;
    }
    if (raw === "true") {
      return true;
    }
  } catch {
    /* ignore quota / private mode */
  }
  return true;
}

function useDesktopDayNav() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia(DAY_NAV_DESKTOP).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(DAY_NAV_DESKTOP);
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return isDesktop;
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
  const [ticketsOpen, setTicketsOpen] = useState(false);
  const [prepOpen, setPrepOpen] = useState(false);
  const [traveloguesOpen, setTraveloguesOpen] = useState(false);
  const [foodOverviewOpen, setFoodOverviewOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopNavOpen, setDesktopNavOpen] = useState(readDesktopNavOpen);
  const isDesktopNav = useDesktopDayNav();
  const menuRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const restoreMenuFocusRef = useRef(true);
  const money = useMoneyRecord();
  const DayView = dayViews[page];
  const shouldScroll = useRef(false);
  const shellRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    restoreMenuFocusRef.current = restoreFocus;
    setMenuOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(DESKTOP_NAV_STORAGE_KEY, String(desktopNavOpen));
    } catch {
      /* ignore quota / private mode */
    }
  }, [desktopNavOpen]);

  const openTickets = useCallback(() => {
    closeMenu(false);
    setPrepOpen(false);
    setTraveloguesOpen(false);
    setFoodOverviewOpen(false);
    money.close();
    setTicketsOpen(true);
  }, [closeMenu, money]);

  const openPrep = useCallback(() => {
    closeMenu(false);
    setTicketsOpen(false);
    setTraveloguesOpen(false);
    setFoodOverviewOpen(false);
    money.close();
    setPrepOpen(true);
  }, [closeMenu, money]);

  const openTravelogues = useCallback(() => {
    closeMenu(false);
    setTicketsOpen(false);
    setPrepOpen(false);
    setFoodOverviewOpen(false);
    money.close();
    setTraveloguesOpen(true);
  }, [closeMenu, money]);

  const openFoodOverview = useCallback(() => {
    closeMenu(false);
    setTicketsOpen(false);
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

  useEffect(() => {
    if (isDesktopNav) {
      closeMenu(false);
    }
  }, [isDesktopNav, closeMenu]);

  const overlayOpen = menuOpen && !isDesktopNav;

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
      return;
    }
    const root = menuRef.current;
    const selected = root?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    (selected ?? root?.querySelector<HTMLElement>("button, a[href]"))?.focus();
    return () => {
      if (restoreMenuFocusRef.current) {
        menuToggleRef.current?.focus();
      }
    };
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

  const current = days.find((day) => day.id === page) ?? days[0];

  return (
    <>
      <IntroWipe targetRef={shellRef} />
      <div ref={shellRef} className="snow-paper min-h-dvh text-fg">
        <a
          href="#daily-tabs"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
          onClick={(event) => {
            event.preventDefault();
            if (isDesktopNav) {
              setDesktopNavOpen(true);
              queueMicrotask(() => document.getElementById(`tab-${page}`)?.focus());
              return;
            }
            openMenu();
          }}
        >
          跳至每日行程
        </a>
        <div data-day-layout className="flex min-h-dvh">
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
            data-open={(isDesktopNav ? desktopNavOpen : overlayOpen) ? "true" : undefined}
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
                    2027仙台冬旅計劃（可修訂）
                  </h1>
                </div>
                <button
                  type="button"
                  className="day-menu-close"
                  aria-label={isDesktopNav ? "關閉側欄" : "關閉日期選單"}
                  onClick={() => {
                    if (isDesktopNav) {
                      setDesktopNavOpen(false);
                      return;
                    }
                    closeMenu(true);
                  }}
                >
                  <IconClose width={20} height={20} />
                </button>
              </div>
              <div className="day-menu-days">
                <DayTabs value={page} onChange={openPage} />
              </div>
              <div className="day-menu-actions">
                <button
                  type="button"
                  className="day-menu-action-btn"
                  aria-pressed={ticketsOpen}
                  aria-haspopup="dialog"
                  onClick={openTickets}
                >
                  購票提醒
                </button>
                <button
                  type="button"
                  className="day-menu-action-btn"
                  aria-pressed={prepOpen}
                  aria-haspopup="dialog"
                  onClick={openPrep}
                >
                  出發準備
                </button>
                <button
                  type="button"
                  className="day-menu-action-btn"
                  aria-pressed={traveloguesOpen}
                  aria-haspopup="dialog"
                  onClick={openTravelogues}
                >
                  參考遊記
                </button>
                <button
                  type="button"
                  className="day-menu-action-btn"
                  aria-pressed={foodOverviewOpen}
                  aria-haspopup="dialog"
                  onClick={openFoodOverview}
                >
                  食物總覽
                </button>
              </div>
          </aside>
          <section className="min-w-0 flex-1 bg-transparent">
            {!(isDesktopNav && desktopNavOpen) ? (
              <div className="day-menu-bar">
                <button
                  ref={menuToggleRef}
                  type="button"
                  className="day-menu-toggle"
                  aria-label={isDesktopNav ? "開啟側欄" : "選擇日期"}
                  aria-haspopup={isDesktopNav ? undefined : "dialog"}
                  aria-expanded={isDesktopNav ? desktopNavOpen : overlayOpen}
                  aria-controls="day-menu"
                  onClick={() => {
                    if (isDesktopNav) {
                      setDesktopNavOpen(true);
                      return;
                    }
                    openMenu();
                  }}
                >
                  <IconMenu width={22} height={22} />
                </button>
              </div>
            ) : null}
            <main>
              <p className="sr-only">{current.label}</p>
              <DayView />
              <div className="page-column pb-10 sm:pb-14">
                <DayPager page={page} onChange={openPage} />
                <p className="mt-8 text-xs text-muted-fg">
                  尚未下訂或待確認的項目會標示；不會代為購票或改訂。
                </p>
              </div>
            </main>
          </section>
        </div>
        <MoneyRecordDialog onJumpDay={openPage} />
        <TicketDialog
          open={ticketsOpen}
          onClose={() => setTicketsOpen(false)}
          onJumpDay={openPage}
        />
        <PrepDialog open={prepOpen} onClose={() => setPrepOpen(false)} />
        <TravelogueDialog
          open={traveloguesOpen}
          onClose={() => setTraveloguesOpen(false)}
          onJumpDay={openPage}
        />
        <FoodOverviewDialog
          open={foodOverviewOpen}
          onClose={() => setFoodOverviewOpen(false)}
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
