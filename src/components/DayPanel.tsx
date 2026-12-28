import { useRef, type ReactNode } from "react";
import { dayPhotos } from "../data/dayPhotos";
import { type DayPage } from "../data/pages";
import { gsap, useGSAP } from "../motion/gsap";
import { DayProvider } from "../hooks/useDay";
import { DayMoneySection } from "./DayMustPay";
import { DayMoneyRecords } from "./DayTodos";

function chapterMeta(day: DayPage) {
  const space = day.label.indexOf(" ");
  const datePart = space === -1 ? day.label : day.label.slice(0, space);
  const name = space === -1 ? day.heading : day.label.slice(space + 1);
  return {
    latinDate: datePart.replaceAll("/", "."),
    name,
  };
}

export function DayPanel({
  day,
  children,
}: {
  day: DayPage;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const meta = chapterMeta(day);

  useGSAP(
    () => {
      const root = panelRef.current;
      if (!root) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) {
            return;
          }

          const heading = root.querySelector("[data-day-heading]");
          const nodes = gsap.utils.toArray<HTMLElement>(
            "[data-timeline-node]",
            root,
          );
          const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });

          if (heading) {
            timeline.fromTo(
              heading,
              { autoAlpha: 0, y: 8 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.32,
                ease: "power2.out",
                clearProps: "opacity,visibility,transform",
              },
              0,
            );
          }

          if (nodes.length > 0) {
            timeline.fromTo(
              nodes,
              { opacity: 0, y: 6 },
              {
                opacity: 1,
                y: 0,
                duration: 0.2,
                stagger: { amount: 0.12 },
                ease: "power2.out",
                clearProps: "opacity,visibility,transform",
              },
              0.08,
            );
          }
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: panelRef },
  );

  const photo = dayPhotos[day.id];

  return (
    <DayProvider day={day}>
    <article
      ref={panelRef}
      role="tabpanel"
      id={`panel-${day.id}`}
      aria-labelledby={`tab-${day.id}`}
    >
      <header className="day-hero">
        <figure className="photo-frame day-hero-frame riso-photo relative">
          <picture>
            <source srcSet={photo.srcSet} type="image/webp" />
            <img
              src={photo.src}
              alt={photo.alt}
              width={960}
              height={640}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-[min(22rem,52vw)] w-full object-cover sm:h-[min(26rem,38vw)]"
              style={
                photo.objectPosition
                  ? { objectPosition: photo.objectPosition }
                  : undefined
              }
            />
          </picture>
          <div
            className="pointer-events-none absolute inset-0 bg-black/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            aria-hidden="true"
          />
          <h2 data-day-heading className="day-hero-title">
            <span className="sr-only">{day.heading}</span>
            <span aria-hidden="true" className="day-hero-meta">
              <span className="day-date">2027 · {meta.latinDate}　星期{day.weekday}</span>
              <span className="day-name">{meta.name}</span>
            </span>
          </h2>
        </figure>
      </header>
      <div className="page-column pt-7 sm:pt-10">
        <div className="day-stack">
          {children}
          <section className="day-ledger" key={day.id} aria-label="當日記帳">
            <h3>記帳</h3>
            <DayMoneyRecords dayId={day.id} />
            <DayMoneySection />
          </section>
        </div>
      </div>
    </article>
    </DayProvider>
  );
}
