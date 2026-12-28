import { CopyName } from "./CopyName";
import { DayTodos } from "./DayTodos";
import { useDesktopDayNav } from "../hooks/useDesktopDayNav";
import { Children, Fragment, isValidElement, useId, useLayoutEffect, useState } from "react";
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
import { OPENING_NOTICE_ROLES, isOpeningHoursText, isRecommendedDeparture, markPlatformsIn } from "./RideHints";
import { TimeList } from "./TimeList";
import { TicketMark, type TicketMarkInfo } from "./TicketMark";

export type { TimelinePhoto };

export type TimelineEntryKind = "transport";

export type TimelineEntry = {
  id?: string;
  kind?: TimelineEntryKind;
  title: string;
  foodName?: string;
  highlight?: boolean;
  guideTime?: string;
  description: string;
  price?: string;
  mustPay?: MustPayItem;
  /** Ticket purchase mark merged from 購票確認: 需購票（¥…）＋開放時間＋地點. */
  ticket?: TicketMarkInfo;
  detail?: ReactNode;
  link?: { href: string; label: string };
  image?: TimelinePhoto;
};

const RAIL_RE = /アクセス線|新幹線|はやぶさ|やまびこ|仙石線|東北本線|仙山線|Skyliner|東武東上線|東上線|地鐵|南北線|JR/;

const TRANSPORT_TITLE_RE =
  /新幹線|はやぶさ|線|巴士|バス|循環|地鐵|Skyliner|出發|返回|回仙台|回大山|回酒店|回程|前往|往|抵|解散|集合/;

function isRailStep(item: TimelineEntry): boolean {
  if (item.kind === "transport") {
    return true;
  }
  if (RAIL_RE.test(item.title)) {
    return true;
  }
  const label = item.link?.label ?? "";
  if (/步行|徒歩/.test(label)) {
    return false;
  }
  return (
    /(線|地鐵)/.test(item.title) ||
    /(駅|站|空港)至.*(駅|站)/.test(label) ||
    /駅至(大山|影城|東京|teamLab|SHIBUYA|成田|日暮里|川越|森林公園|東武日光|浅草|浜松町|バスターミナル)/.test(label)
  );
}


function nodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeText).join("");
  }
  if (isValidElement(node)) {
    return nodeText((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function isPlaceStep(item: TimelineEntry): boolean {
  return item.kind !== "transport" && !TRANSPORT_TITLE_RE.test(item.title);
}

function openingLine(time: string, role: string, note: string): string {
  return [time, role, note].filter(Boolean).join(" · ");
}

function hoursAlreadyShown(existing: string[], line: string): boolean {
  const compact = line.replace(/\s+/g, "");
  const lineTime = compact.match(/\d{1,2}:\d{2}/)?.[0] ?? "";
  return existing.some((item) => {
    const other = item.replace(/\s+/g, "");
    if (other.includes(compact) || compact.includes(other)) {
      return true;
    }
    // A closing time already covered by a full range, e.g. 23:00 inside 11:00–23:00.
    return Boolean(lineTime && other.includes(lineTime) && /\d{1,2}:\d{2}[–-]\d{1,2}:\d{2}/.test(other));
  });
}

function noticeBelongsToTitle(title: string, note: string): boolean {
  const others = ["ILLUMILIA", "日本橋さくら通り", "まい泉"];
  return !others.some((name) => note.includes(name) && !title.includes(name));
}

function pullOpeningMeta(detail: ReactNode, placeTitle: string): { lines: string[]; detail: ReactNode } {
  const lines: string[] = [];

  function peel(node: ReactNode): ReactNode {
    if (node == null || typeof node === "boolean") {
      return node;
    }
    if (isValidElement(node) && node.type === TimeNotice) {
      const props = node.props as { lead?: ReactNode; items: { time: ReactNode; role: string; note?: ReactNode }[] };
      const kept = [];
      for (const item of props.items) {
        const openingTime = nodeText(item.time);
        const clockOpening = /\d{1,2}:\d{2}/.test(openingTime) || item.role !== "開至";
        if (OPENING_NOTICE_ROLES.has(item.role) && clockOpening && noticeBelongsToTitle(placeTitle, nodeText(item.note))) {
          const line = openingLine(nodeText(item.time), item.role, nodeText(item.note));
          if (line && !hoursAlreadyShown(lines, line)) {
            lines.push(line);
          }
          continue;
        }
        kept.push(item);
      }
      if (kept.length === 0 && !props.lead) {
        return null;
      }
      if (kept.length === props.items.length) {
        return node;
      }
      return <TimeNotice lead={props.lead} items={kept} />;
    }
    if (isValidElement(node) && node.type === TimeList) {
      const props = node.props as { times: ReactNode[] };
      if (!Array.isArray(props.times)) {
        return node;
      }
      const kept: ReactNode[] = [];
      let changed = false;
      for (const entry of props.times) {
        const label =
          typeof entry === "string"
            ? entry
            : isValidElement(entry)
              ? ""
              : entry && typeof entry === "object" && "label" in (entry as object)
                ? nodeText((entry as unknown as { label: ReactNode }).label)
                : "";
        if (/^營業\s/.test(label) || /^營業\d/.test(label)) {
          if (!hoursAlreadyShown(lines, label)) {
            lines.push(label);
          }
          changed = true;
          continue;
        }
        kept.push(entry);
      }
      if (!changed) {
        return node;
      }
      if (kept.length === 0) {
        return null;
      }
      return <TimeList {...props} times={kept} />;
    }
    if (Array.isArray(node) || (isValidElement(node) && node.type === Fragment)) {
      const children = Array.isArray(node)
        ? node
        : Children.toArray((node as ReactElement<{ children?: ReactNode }>).props.children);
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

  return { lines, detail: peel(detail) };
}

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
  const hoursUnderName =
    isPlaceStep(item) &&
    isOpeningHoursText(item.description, item.title);
  const pulled = isPlaceStep(item) ? pullOpeningMeta(item.detail, item.title) : { lines: [] as string[], detail: item.detail };
  const supportLines: string[] = [];
  if (hoursUnderName) {
    supportLines.push(item.description);
  }
  for (const line of pulled.lines) {
    if (!hoursAlreadyShown(supportLines, line)) {
      supportLines.push(line);
    }
  }
  const displayItem = pulled.detail === item.detail ? item : { ...item, detail: pulled.detail };
  const railStep =
    isRailStep(item) && !/步行|徒歩/.test(item.title) && !/步行|徒歩/.test(item.link?.label ?? "");
  const recommendedDeparture = isRecommendedDeparture(item.description);
  const header = (
        <div className="timeline-step-header">
          <div className="timeline-step-heading">
            <div className="item-title-row">
              <h3 id={titleId} className="timeline-step-title">
                {item.foodName ? item.title.split(item.foodName).map((part, i) => (
                  <span key={i}>{i > 0 && <CopyName name={item.foodName!} />}{markStations(part)}</span>
                )) : markStations(item.title)}
              </h3>
              {mapLink ? <MapIconLink href={mapLink.href} label={mapLink.label} route={railStep} /> : null}
              {supportLines.length > 0 ? (
                <p className="step-support-meta">{supportLines.join("；")}</p>
              ) : null}
            </div>
          </div>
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
            {item.description && !hoursUnderName ? (
              <p
                className={`timeline-step-time-text${recommendedDeparture ? " timeline-step-time-text--suitable" : ""}`}
              >
                {recommendedDeparture ? <span className="suitable-time-label">合適時刻</span> : null}
                {markPlatformsIn(item.description)}
              </p>
            ) : null}
          </div>
        </div>
  );

  return (
    <li
      data-timeline-node
      data-stop-title={item.title}
      data-highlight={item.highlight || undefined}
      data-transport={railStep || undefined}
      data-stop-time={item.description}
      data-guide-time={item.guideTime}
      data-stop-map={mapLink?.href}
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
        {item.image ? (
          <div className="timeline-photo-head content-photo-row">
            <div className="timeline-photo-head-copy content-photo-copy">
              {header}
            </div>
            <ContentPhoto image={item.image} />
          </div>
        ) : (
          header
        )}
        <div className="timeline-step-body">
        <TimelineStepBody
          item={displayItem}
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
  const hasNotices = notices.length > 0;
  const hasFee = Boolean(item.mustPay || item.price || item.ticket);
  const restBlock = (afterFee: boolean) =>
    rest ? (
      <div className={`${afterFee && hasFee ? "mt-2.5" : ""} text-base text-pretty text-fg`}>
        {markStationsIn(rest)}
      </div>
    ) : null;

  return (
    <>
      {item.ticket ? <TicketMark ticket={item.ticket} /> : null}
      {item.ticket ? null : <FeeLine item={item} />}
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
    /** Limit continueMainFrom to these earlier-period option ids. Omit to hide for any non-main option. */
    continueMainWhenIds?: readonly string[];
  }[];
}) {
  const day = useDay();
  const addon = usePeriodAddon();
  const options = useSelectedOptions();
  const itemsByLabel = new Map(periods.map((period) => [period.label, period.items]));
  const continueFromByLabel = new Map(
    periods.map((period) => [period.label, period.continueMainFrom]),
  );
  const continueWhenIdsByLabel = new Map(
    periods.map((period) => [period.label, period.continueMainWhenIds]),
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

  const panels = visible.flatMap((label) => {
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
    const continueWhenIds = continueWhenIdsByLabel.get(label);
    const hideContinuedMain = Boolean(
      priorTrip &&
        priorTrip.activities.length > 0 &&
        priorTrip.selectedActivity != null &&
        (!continueWhenIds ||
          (priorTrip.selectedId != null && continueWhenIds.includes(priorTrip.selectedId))),
    );
    // Selecting a morning trip alternative hides the continued period's main
    // line (and that period entirely when it has no own trip tabs), so a
    // full-day morning option does not leave an empty afternoon heading or
    // dangling Kawagoe/Ginzan afternoon chips.
    if (hideContinuedMain) {
      return [];
    }
    return [{ label, items, trip, visitTakesTimeline }];
  });
  const desktop = useDesktopDayNav();
  const [picked, pick] = useState<PeriodLabel>();
  const active = panels.find(panel => panel.label === picked)?.label ?? panels[0]?.label;
  const prefix = "period-" + day.id + "-";

  return (
    <div className="period-stack">
      {desktop && (
        <div className="period-tabs" role="tablist" aria-label="行程時段">
          {panels.map(({ label }, index) => (
            <button key={label} type="button" role="tab" id={prefix + label}
              aria-selected={active === label} aria-controls={prefix + label + "-panel"}
              tabIndex={active === label ? 0 : -1}
              onClick={() => pick(label)}
              onKeyDown={event => {
                const size = panels.length;
                const next = { ArrowLeft: (index + size - 1) % size, ArrowRight: (index + 1) % size,
                  Home: 0, End: size - 1 }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                const target = panels[next]!.label;
                pick(target);
                document.getElementById(prefix + target)?.focus();
              }}>{label}</button>
          ))}
        </div>
      )}
      {panels.map(({ label, items, trip, visitTakesTimeline }) => {
        const morningRoute = resolveMorningRoute(day.id, label, options.selectedId(day.id, label));
        return (
          <section key={label} className="period-block" data-period={label}
            id={prefix + label + "-panel"} role={desktop ? "tabpanel" : undefined}
            aria-labelledby={desktop ? prefix + label : undefined}
            tabIndex={desktop ? 0 : undefined} hidden={desktop && label !== active}>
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
            <DayTodos dayId={day.id} period={label} />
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
          </section>
        );
      })}
    </div>
  );
}
