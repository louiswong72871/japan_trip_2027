import { Children, Fragment, isValidElement, useId, useLayoutEffect } from "react";
import type { ReactElement, ReactNode } from "react";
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
import { TimeNotice } from "./TimeNotice";
import type { MustPayItem } from "../data/dayMustPay";
import { MustPayFee } from "./DayMustPay";
import { MoneyText } from "./Money";
import { markStations, markStationsIn } from "./Station";
import { isGoogleMapsUrl, MapIconLink, TextLink } from "./TextLink";
import { useDay } from "../hooks/useDay";
import { resolveMorningRoute } from "../data/morningRoutes";

export type { TimelinePhoto };

export type TimelineEntryKind = "transport";

export type TimelineEntry = {
  id?: string;
  kind?: TimelineEntryKind;
  title: string;
  description: string;
  price?: string;
  mustPay?: MustPayItem;
  detail?: ReactNode;
  link?: { href: string; label: string };
  image?: TimelinePhoto;
};

function entryKey(item: TimelineEntry, scope: string) {
  return item.id ?? `${scope}:${item.title}:${item.description}`;
}

function isTimeNoticeElement(node: ReactNode): node is ReactElement {
  return isValidElement(node) && node.type === TimeNotice;
}

function splitTimeNotices(detail: ReactNode): { notices: ReactNode[]; rest: ReactNode } {
  const notices: ReactNode[] = [];

  function peel(node: ReactNode): ReactNode {
    if (node == null || typeof node === "boolean") {
      return node;
    }
    if (isTimeNoticeElement(node)) {
      notices.push(node);
      return null;
    }
    if (Array.isArray(node) || (isValidElement(node) && node.type === Fragment)) {
      const children = Array.isArray(node) ? node : Children.toArray((node as ReactElement<{ children?: ReactNode }>).props.children);
      const kept = children.map(peel).filter((child) => child != null && child !== false);
      if (kept.length === 0) {
        return null;
      }
      if (kept.length === 1) {
        return kept[0];
      }
      return kept;
    }
    return node;
  }

  return { notices, rest: peel(detail) };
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
                {markStations(item.title)}
              </h3>
              {mapLink ? <MapIconLink href={mapLink.href} label={mapLink.label} /> : null}
            </div>
          </div>
        </div>
        <div className="timeline-step-body">
        <TimelineStepBody
          item={item}
          otherLink={otherLink}
        />
      </div>
      </div>
    </li>
  );
}

function FeeLine({ item }: { item: TimelineEntry }) {
  if (item.mustPay) {
    return <MustPayFee item={item.mustPay} />;
  }
  if (item.price) {
    return (
      <p className="text-base font-bold">
        {markStationsIn(<MoneyText>{item.price}</MoneyText>)}
      </p>
    );
  }
  return null;
}

function StepLink({ link }: { link: { href: string; label: string } | null }) {
  if (!link) {
    return null;
  }
  return (
    <p className="mt-4">
      <TextLink href={link.href}>{link.label}</TextLink>
    </p>
  );
}

function TimelineStepBody({
  item,
  otherLink,
}: {
  item: TimelineEntry;
  otherLink: { href: string; label: string } | null;
}) {
  const { notices, rest } = item.detail
    ? splitTimeNotices(item.detail)
    : { notices: [] as ReactNode[], rest: null };
  const hasPhoto = Boolean(item.image);
  const hasNotices = notices.length > 0;
  const hasFee = Boolean(item.mustPay || item.price);
  const restBlock = (afterFee: boolean) =>
    rest ? (
      <div className={`${afterFee && hasFee ? "mt-2.5" : ""} text-base text-pretty text-fg`}>
        {markStationsIn(rest)}
      </div>
    ) : null;

  if (hasPhoto && hasNotices) {
    return (
      <>
        <FeeLine item={item} />
        <div className={`step-photo-notices${hasFee ? " step-photo-notices--after-fee" : ""}`}>
          {item.image ? <ContentPhoto image={item.image} /> : null}
          <div className="step-photo-notices-cards">{notices}</div>
        </div>
        {restBlock(false)}
        <StepLink link={otherLink} />
      </>
    );
  }

  if (hasPhoto && item.image) {
    return (
      <div className="content-photo-row timeline-photo-row">
        <ContentPhoto image={item.image} />
        <div className="content-photo-copy">
          <FeeLine item={item} />
          {restBlock(true)}
          <StepLink link={otherLink} />
        </div>
      </div>
    );
  }

  return (
    <>
      <FeeLine item={item} />
      {hasNotices ? <div className={hasFee ? "mt-2.5" : undefined}>{notices}</div> : null}
      {restBlock(!hasNotices)}
      <StepLink link={otherLink} />
    </>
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
  const dayStops = PERIOD_ORDER.flatMap((label) => itemsByLabel.get(label) ?? []);
  const visible = PERIOD_ORDER.filter((label) =>
    periodHasContent({
      itemCount: itemsByLabel.get(label)?.length ?? 0,
      addon,
      label,
      dayStops,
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
        // Selecting a morning trip alternative hides the continued period's main
        // line (and that period entirely when it has no own trip tabs), so a
        // full-day morning option does not leave an empty afternoon heading or
        // dangling Kawagoe/Ginzan afternoon chips.
        if (hideContinuedMain) {
          return null;
        }
        const morningRoute = resolveMorningRoute(day.id, label, options.selectedId(day.id, label));
        return (
          <section key={label} className="period-block" data-period={label}>
            <div className="period-heading-row">
              <h3 className="period-heading">{label}</h3>
              {morningRoute ? (
                <p className="period-heading-route">{markStations(morningRoute.label)}</p>
              ) : null}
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
            {hideContinuedMain ? null : (
              <PeriodAddonSections
                label={label}
                dayStops={dayStops}
                mainPanel={
                  !visitTakesTimeline && (items.length > 0 || addon?.mainExtras?.[label]) ? (
                    <>
                      {addon?.mainExtras?.[label]}
                      {items.length > 0 ? <Timeline items={items} idScope={`${day.id}:${label}`} /> : null}
                    </>
                  ) : null
                }
              />
            )}
          </section>
        );
      })}
    </div>
  );
}
