import { useId, useLayoutEffect } from "react";
import type { ReactNode } from "react";
import {
  PeriodAddonSections,
  PeriodTripTabs,
  periodHasContent,
  periodTripTabState,
  useAlternativeSelect,
  usePeriodAddon,
} from "./Alternatives";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { ContentPhoto, type TimelinePhoto } from "./ContentPhoto";
import { MoneyText } from "./Money";
import { isGoogleMapsUrl, MapIconLink, TextLink } from "./TextLink";
import { useDay } from "../hooks/useDay";

export type { TimelinePhoto };

export type TimelineEntryKind = "transport";

export type TimelineEntry = {
  id?: string;
  kind?: TimelineEntryKind;
  title: string;
  description: string;
  price?: string;
  detail?: ReactNode;
  link?: { href: string; label: string };
  image?: TimelinePhoto;
};

function entryKey(item: TimelineEntry, scope: string) {
  return item.id ?? `${scope}:${item.title}:${item.description}`;
}

export function Timeline({
  items,
  idScope,
}: {
  items: TimelineEntry[];
  idScope?: string;
}) {
  const day = useDay();
  const alternative = useAlternativeSelect();
  const scope = idScope ?? day.id;
  const registerTimeline = alternative?.registerTimeline;
  const hasTransport = items.some((item) => item.kind === "transport");
  const showChoiceChecks = false;

  useLayoutEffect(() => {
    if (!registerTimeline) {
      return;
    }
    return registerTimeline({ hasTransport });
  }, [registerTimeline, hasTransport]);

  return (
    <ol className="timeline-list nb-card m-0 list-none">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        const active = index === 0;
        return (
          <TimelineItem
            key={entryKey(item, scope)}
            item={item}
            last={last}
            active={active}
            showRail={items.length > 1}
            showChoiceChecks={showChoiceChecks}
          />
        );
      })}
    </ol>
  );
}

function TimelineItem({
  item,
  last,
  active,
  showRail,
  showChoiceChecks,
}: {
  item: TimelineEntry;
  last: boolean;
  active: boolean;
  showRail: boolean;
  showChoiceChecks: boolean;
}) {
  const titleId = useId();
  const alternative = useAlternativeSelect();
  const showCheckbox = showChoiceChecks && item.kind === "transport";
  const mapLink =
    item.link && isGoogleMapsUrl(item.link.href) ? item.link : null;
  const otherLink = item.link && !mapLink ? item.link : null;
  return (
    <li
      data-timeline-node
      data-checked={alternative?.selected && showCheckbox ? "true" : "false"}
      className={`timeline-step${showChoiceChecks ? " timeline-step--with-check" : ""}${last ? " timeline-step--last" : ""}`}
    >
      <div className="timeline-step-rail">
        {showRail ? (
          <span
            className={`timeline-rail-line absolute left-1/2 -translate-x-1/2 ${
              active ? "top-3 bottom-0" : last ? "top-0 h-4" : "inset-y-0"
            }`}
            aria-hidden="true"
          />
        ) : null}
        <span
          className={`timeline-node relative z-1 mt-0.5 shrink-0 ${
            active ? "is-active" : ""
          }`}
          aria-hidden="true"
        />
      </div>
      <div className="timeline-step-main">
        <div className="timeline-step-header">
          <div className="timeline-step-time">
            {showCheckbox ? (
              <label className="timeline-step-check-hit flex shrink-0 cursor-pointer items-center justify-center">
                <input
                  type="checkbox"
                  checked={Boolean(alternative?.selected)}
                  onChange={() => alternative?.toggle()}
                  aria-labelledby={titleId}
                />
              </label>
            ) : null}
            <p className="timeline-step-time-text">
              {item.description}
            </p>
          </div>
          <div className="timeline-step-heading">
            <div className="item-title-row">
              <h3 id={titleId} className="timeline-step-title">
                {item.title}
              </h3>
              {mapLink ? <MapIconLink href={mapLink.href} label={mapLink.label} /> : null}
            </div>
          </div>
        </div>
        <div className="timeline-step-body">
        <div className={item.image ? "content-photo-row" : undefined}>
          <div className={item.image ? "content-photo-copy" : undefined}>
            {item.price ? (
              <p className="text-base font-bold">
                <MoneyText>{item.price}</MoneyText>
              </p>
            ) : null}
            {item.detail ? (
              <div className={`${item.price ? "mt-2.5" : ""} text-base text-pretty text-fg`}>{item.detail}</div>
            ) : null}
            {otherLink ? (
              <p className="mt-4">
                <TextLink href={otherLink.href}>{otherLink.label}</TextLink>
              </p>
            ) : null}
          </div>
          {item.image ? <ContentPhoto image={item.image} /> : null}
        </div>
      </div>
      </div>
    </li>
  );
}

export type PeriodLabel = "早上" | "下午" | "晚上";

const PERIOD_ORDER: PeriodLabel[] = ["早上", "下午", "晚上"];

export function TimelinePeriods({
  periods,
}: {
  periods: {
    label: PeriodLabel;
    items: TimelineEntry[];
    /** Hide this period's main timeline when a non-main trip option is selected in that earlier period. */
    continueMainFrom?: PeriodLabel;
  }[];
}) {
  const day = useDay();
  const addon = usePeriodAddon();
  const options = useSelectedOptions();
  const itemsByLabel = new Map(periods.map((period) => [period.label, period.items]));
  const continueFromByLabel = new Map(
    periods.map((period) => [period.label, period.continueMainFrom]),
  );
  const visible = PERIOD_ORDER.filter((label) =>
    periodHasContent({
      itemCount: itemsByLabel.get(label)?.length ?? 0,
      addon,
      label,
    }),
  );

  return (
    <div className="period-stack">
      {visible.map((label) => {
        const items = itemsByLabel.get(label) ?? [];
        const visitTakesTimeline = Boolean(
          addon && addon.visitModes.some((group) => group.periods.some((period) => period.label === label)),
        );
        const trip = periodTripTabState({
          supplements: addon?.supplements ?? [],
          label,
          savedId: options.selectedId(day.id, label),
        });
        const tripTakesTimeline = trip.selectedActivity != null;
        const continueMainFrom = continueFromByLabel.get(label);
        const priorTrip = continueMainFrom
          ? periodTripTabState({
              supplements: addon?.supplements ?? [],
              label: continueMainFrom,
              savedId: options.selectedId(day.id, continueMainFrom),
            })
          : null;
        const hideContinuedMain = Boolean(
          priorTrip && priorTrip.activities.length > 0 && priorTrip.selectedActivity != null,
        );
        return (
          <section key={label} className="period-block" data-period={label}>
            <div className="period-heading-row">
              <h3 className="period-heading">{label}</h3>
            </div>
            {trip.activities.length > 0 ? (
              <PeriodTripTabs
                activities={trip.activities}
                label={label}
                mainLabel={addon?.mainTabLabels?.[label] ?? "主線"}
                mainDetail={addon?.mainTabDetails?.[label]}
                mainImage={addon?.mainTabImages?.[label]}
              />
            ) : null}
            {!visitTakesTimeline && !tripTakesTimeline && !hideContinuedMain && (items.length > 0 || addon?.mainExtras?.[label]) ? (
              <div className="period-trip-panel">
                {addon?.mainExtras?.[label]}
                {items.length > 0 ? <Timeline items={items} idScope={`${day.id}:${label}`} /> : null}
              </div>
            ) : null}
            {hideContinuedMain ? null : <PeriodAddonSections label={label} />}
          </section>
        );
      })}
    </div>
  );
}
