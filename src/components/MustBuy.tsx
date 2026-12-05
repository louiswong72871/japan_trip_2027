import type { ReactNode } from "react";
import type { FoodPeriodLabel } from "../data/foodPeriods";
import { useDay } from "../hooks/useDay";
import { useFoodPeriods } from "../hooks/useFoodPeriods";
import { ContentPhoto, type TimelinePhoto } from "./ContentPhoto";
import { MoneyText } from "./Money";
import { ShareLinks, type ShareLink } from "./ShareLinks";
import { markStations, markStationsIn } from "./Station";
import { isGoogleMapsUrl, MapIconLink, TextLink } from "./TextLink";

function mapsButtonLabel(label: string) {
  return /^Google\s*地圖/.test(label.trim()) ? label : `Google 地圖：${label}`;
}

export type FoodItemKind = "restaurant" | "goods";

export type MustBuyEntry = {
  id: string;
  kind: FoodItemKind;
  item: string;
  shop: { href: string; label: string };
  hours: string;
  price?: string;
  when?: string;
  walk?: string;
  share?: ShareLink[];
  image?: TimelinePhoto;
  /** Periods where this item can reasonably be eaten or bought. Declared explicitly. */
  periods: FoodPeriodLabel[];
};

export function RestaurantCardBody({
  name,
  hours,
  price,
  image,
  link,
  share,
  children,
}: {
  name: string;
  hours?: string;
  price?: string;
  image?: TimelinePhoto;
  link?: { href: string; label: string };
  share?: ShareLink[];
  children?: ReactNode;
}) {
  const mapLink = link && isGoogleMapsUrl(link.href) ? link : null;
  const otherLink = link && !mapLink ? link : null;

  return (
    <div
      className={image ? "restaurant-card-body content-photo-row" : "restaurant-card-body"}
      data-has-photo={image ? "true" : "false"}
    >
      <div className="restaurant-card-copy content-photo-copy min-w-0">
        <div className="item-title-row">
          <p className="must-buy-title">{markStations(name)}</p>
          {mapLink ? <MapIconLink href={mapLink.href} label={mapLink.label} /> : null}
        </div>
        {hours || price ? (
          <p className="must-buy-support mt-1.5 text-pretty">
            {hours}
            {hours && price ? " · " : null}
            {price ? <MoneyText>{price}</MoneyText> : null}
          </p>
        ) : null}
        {markStationsIn(children)}
        {otherLink ? (
          <p className="must-buy-support mt-1.5 text-pretty">
            <TextLink href={otherLink.href}>{otherLink.label}</TextLink>
          </p>
        ) : null}
        {share ? <ShareLinks links={share} /> : null}
      </div>
      {image ? <ContentPhoto image={image} /> : null}
    </div>
  );
}

export type FoodDedupeStop = {
  title: string;
  image?: { src: string };
};

export function foodMatchesStop(entry: MustBuyEntry, stop: FoodDedupeStop): boolean {
  if (entry.image?.src && stop.image?.src === entry.image.src) {
    return true;
  }
  if (stop.title.includes(entry.item)) {
    return true;
  }
  const parts = entry.item
    .split(/[／/、]/)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2);
  return parts.some((part) => stop.title.includes(part));
}

export function foodsForPeriod(
  items: MustBuyEntry[] | undefined,
  period: FoodPeriodLabel,
  dayStops: FoodDedupeStop[] = [],
): MustBuyEntry[] {
  if (!items) {
    return [];
  }
  return items.filter(
    (entry) =>
      entry.periods.includes(period) && !dayStops.some((stop) => foodMatchesStop(entry, stop)),
  );
}

function FoodCard({
  entry,
  period,
}: {
  entry: MustBuyEntry;
  period: FoodPeriodLabel;
}) {
  const day = useDay();
  const foodPeriods = useFoodPeriods();
  const selected = foodPeriods.isSelected(entry.id, day.id, period);
  const shopIsMap = isGoogleMapsUrl(entry.shop.href);

  return (
    <article
      className={
        entry.kind === "restaurant"
          ? "food-banner restaurant-option-card alt-option-card content-photo-row"
          : "food-banner alt-option-card content-photo-row"
      }
      data-kind={entry.kind}
      data-has-photo={entry.image ? "true" : "false"}
      data-selected={selected ? "true" : "false"}
    >
      <div className="food-banner-body content-photo-copy min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="item-title-row min-w-0 flex-1">
            <p className="must-buy-title">{markStations(entry.item)}</p>
            {shopIsMap ? (
              <MapIconLink href={entry.shop.href} label={mapsButtonLabel(entry.shop.label)} />
            ) : null}
          </div>
          <label className="option-select-hit flex shrink-0 cursor-pointer items-center gap-2 text-sm font-bold">
            <input
              type="checkbox"
              checked={selected}
              onChange={() => foodPeriods.toggle(entry.id, day.id, period)}
            />
            選用
          </label>
        </div>
        <p className="must-buy-support mt-1.5 text-pretty">
          {shopIsMap ? (
            markStations(entry.shop.label)
          ) : (
            <TextLink href={entry.shop.href}>{markStations(entry.shop.label)}</TextLink>
          )}
          {entry.walk ? <> · {markStations(entry.walk)}</> : null}
        </p>
        <p className="must-buy-support mt-1 text-pretty">
          {entry.hours}
          {entry.price ? <> · <MoneyText>{entry.price}</MoneyText></> : null}
        </p>
        {entry.when ? (
          <p className="must-buy-support mt-1 text-pretty">{markStations(entry.when)}</p>
        ) : null}
        {entry.share ? <ShareLinks links={entry.share} /> : null}
      </div>
      {entry.image ? <ContentPhoto image={entry.image} /> : null}
    </article>
  );
}

export function PeriodFoods({
  period,
  items,
  dayStops = [],
}: {
  period: FoodPeriodLabel;
  items: MustBuyEntry[];
  dayStops?: FoodDedupeStop[];
}) {
  const visible = foodsForPeriod(items, period, dayStops);
  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="period-foods" aria-label={`${period}可吃或可買`}>
      <h4 className="period-addon-heading">可吃／可買</h4>
      <div className="food-banner-list">
        {visible.map((entry) => (
          <FoodCard key={entry.id} entry={entry} period={period} />
        ))}
      </div>
    </section>
  );
}

/** Data carrier for DaySchedule; food cards render inside matching timeline periods. */
export function MustBuy({
  items,
  empty: _empty,
}: {
  items?: MustBuyEntry[];
  empty?: ReactNode;
}) {
  void items;
  void _empty;
  return null;
}
