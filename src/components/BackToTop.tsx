import { useEffect, useState } from "react";
import { IconArrowUp } from "./icons";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>("[data-day-layout]");
    const onScroll = () => {
      setVisible((scroller ? scroller.scrollTop : window.scrollY) > 400);
    };
    onScroll();
    const target: HTMLElement | Window = scroller ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      className="ui-btn fixed right-4 bottom-4 z-40 inline-flex min-h-11 cursor-pointer items-center gap-2 bg-yellow px-5 py-2 text-sm font-bold text-ink"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const scroller = document.querySelector<HTMLElement>("[data-day-layout]");
        (scroller ?? window).scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <IconArrowUp />
      <span className="sr-only">回到最上</span>
    </button>
  );
}
