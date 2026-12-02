import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { days, type DayId, type DayPage } from "../data/pages";
import { refs } from "../data/refs";
import { dayIcons } from "./dayIcons";
import { TextLink } from "./TextLink";

const SENDAI_DAY_IDS: readonly DayId[] = ["arrive", "ginzan", "fox", "juhyo", "donto"];
const TOKYO_DAY_IDS: readonly DayId[] = ["tokyo", "harry", "tokyo17", "depart"];

function moveSliderTo(slider: HTMLElement, item: HTMLElement) {
  slider.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`;
  slider.style.width = `${item.offsetWidth}px`;
  slider.style.height = `${item.offsetHeight}px`;
}

function CityLabel({ children }: { children: string }) {
  return (
    <p className="day-tab-city">
      {children}
    </p>
  );
}

export function DayTabs({
  value,
  onChange,
}: {
  value: DayId;
  onChange: (id: DayId) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const selected = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    const scroller = list?.parentElement;
    if (!list || !selected || !scroller) {
      return;
    }
    const scrollerRect = scroller.getBoundingClientRect();
    const selectedRect = selected.getBoundingClientRect();
    const fullyVisible =
      selectedRect.top >= scrollerRect.top && selectedRect.bottom <= scrollerRect.bottom;
    if (fullyVisible) {
      return;
    }
    const top =
      scroller.scrollTop +
      (selectedRect.top - scrollerRect.top) -
      (scrollerRect.height - selectedRect.height) / 2;
    scroller.scrollTo({
      top: Math.max(0, top),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [value]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const slider = sliderRef.current;
    if (!list || !slider) {
      return;
    }

    const sync = () => {
      const item = list.querySelector<HTMLElement>(`[data-day-tab="${value}"]`);
      if (item) {
        moveSliderTo(slider, item);
        slider.dataset.ready = "true";
      }
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(list);
    for (const item of list.querySelectorAll("[data-day-tab]")) {
      observer.observe(item);
    }
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [value]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = days.findIndex((day) => day.id === value);
    if (index < 0) {
      return;
    }
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % days.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + days.length) % days.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = days.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    onChange(days[next].id);
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[next]?.focus();
  };

  const renderDayTab = (day: DayPage) => {
    const selected = value === day.id;
    const Icon = dayIcons[day.id];
    const datePart = day.label.split(" ")[0] ?? day.label;
    return (
      <button
        key={day.id}
        type="button"
        role="tab"
        data-day-tab={day.id}
        aria-selected={selected}
        aria-controls={`panel-${day.id}`}
        id={`tab-${day.id}`}
        tabIndex={selected ? 0 : -1}
        onClick={() => onChange(day.id)}
        className={`day-tab relative z-1 flex w-full cursor-pointer items-center text-left ${
          selected ? "is-current font-bold text-ink" : "font-medium text-muted-fg"
        }`}
      >
        <Icon />
        <span className="day-tab-label">
          <span className="day-tab-date font-latin tracking-wide">
            {datePart}
          </span>
          <span className="day-tab-name">{day.label.slice(datePart.length).trim()}</span>
        </span>
      </button>
    );
  };

  const sendaiDays = SENDAI_DAY_IDS.map((id) => days.find((day) => day.id === id)).filter(
    (day): day is DayPage => day != null,
  );
  const tokyoDays = TOKYO_DAY_IDS.map((id) => days.find((day) => day.id === id)).filter(
    (day): day is DayPage => day != null,
  );

  return (
    <div
      ref={listRef}
      id="daily-tabs"
      role="tablist"
      aria-label="每日行程"
      aria-orientation="vertical"
      onKeyDown={onKeyDown}
      className="day-tab-list relative flex flex-col"
    >
      <span ref={sliderRef} className="day-tab-slider" aria-hidden="true" />
      <CityLabel>仙台</CityLabel>
      {sendaiDays.map(renderDayTab)}
      <div
        className="mx-2 my-2 h-px shrink-0 bg-[color-mix(in_srgb,var(--muted-fg)_22%,transparent)]"
        role="presentation"
        aria-hidden="true"
      />
      <div className="flex flex-col items-start gap-1">
        <CityLabel>東京</CityLabel>
        <TextLink
          href={refs.hostCheckinGuide.href}
          className="day-tab-guide"
        >
          房東簡報
        </TextLink>
      </div>
      {tokyoDays.map(renderDayTab)}
    </div>
  );
}
