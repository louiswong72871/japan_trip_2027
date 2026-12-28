import { useLayoutEffect, useRef, useState } from "react";
import type { DayId } from "../data/pages";
import { useSelectedOptions } from "../hooks/useSelectedOptions";

export function PeriodNav({ day }: { day: DayId }) {
  const nav = useRef<HTMLElement>(null);
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState("");
  const options = useSelectedOptions();

  useLayoutEffect(() => {
    const bar = nav.current?.parentElement;
    const layout = bar?.closest<HTMLElement>("[data-day-layout]");
    const panel = document.getElementById("panel-" + day);
    if (!bar || !layout || !panel) return;
    const blocks = Array.from(panel.querySelectorAll<HTMLElement>(".period-block[data-period]"));
    setSections(blocks);
    const sync = () => {
      const edge = bar.getBoundingClientRect().bottom + 14;
      const reached = blocks.filter(el => el.getBoundingClientRect().top <= edge);
      const atEnd = layout.scrollTop > 0 && layout.scrollTop + layout.clientHeight >= layout.scrollHeight - 2;
      const current = atEnd ? blocks.at(-1) : reached.at(-1) ?? blocks[0];
      setActive(current?.dataset.period ?? "");
      layout.style.setProperty("--trip-offset", bar.offsetHeight + 10 + "px");
    };
    const resize = new ResizeObserver(sync);
    resize.observe(bar);
    resize.observe(panel);
    layout.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      resize.disconnect();
      layout.removeEventListener("scroll", sync);
    };
  }, [day, options]);

  return <nav ref={nav} className="period-nav" aria-label="跳至時段">
    {sections.map(section => <button type="button" key={section.dataset.period}
      aria-current={active === section.dataset.period ? "location" : undefined}
      onClick={() => {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        section.scrollIntoView({ block: "start" });
      }}>{section.dataset.period}</button>)}
  </nav>;
}
