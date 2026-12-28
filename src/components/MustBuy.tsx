import { CopyName } from "./CopyName";
import { FoodGloss } from "./FoodGloss";
import type { ReactNode } from "react";
import type { FoodPeriodLabel } from "../data/foodPeriods";
import { useDay } from "../hooks/useDay";
import { useFoodPeriods } from "../hooks/useFoodPeriods";
import { FoodPhotoSlot, type TimelinePhoto } from "./ContentPhoto";
import { MoneyText } from "./Money";
import { ShareLinks, type ShareLink } from "./ShareLinks";
import { markStations, markStationsIn } from "./Station";
import { isGoogleMapsUrl, TextLink } from "./TextLink";

export type FoodItemKind = "restaurant" | "goods";

export type OrderCueLabel = "要點" | "要買";

export type MustBuyEntry = {
  id: string;
  kind: FoodItemKind;
  item: string;
  shop: { href: string; label: string };
  /** Public street / station address shown under the item; linked to Google Maps place. */
  address?: string;
  hours: string;
  price?: string;
  when?: string;
  walk?: string;
  share?: ShareLink[];
  image?: TimelinePhoto;
  /** Cue for the named item to ask for; restaurant defaults to 要點. Omit for non-food goods. */
  order?: OrderCueLabel;
  /** Periods where this item can reasonably be eaten or bought. Declared explicitly. */
  periods: FoodPeriodLabel[];
};

function FoodAddressLink({
  address,
  href,
}: {
  address: string;
  href: string;
}) {
  if (isGoogleMapsUrl(href)) {
    return (
      <p className="food-address mt-1 text-pretty">
        <TextLink href={href}>{address}</TextLink>
      </p>
    );
  }
  return <p className="food-address mt-1 text-pretty">{address}</p>;
}

export function RestaurantCardBody({
  name,
  hours,
  price,
  image,
  link,
  address,
  mapsHref,
  share,
  order,
  children,
}: {
  name: string;
  hours?: string;
  price?: string;
  image?: TimelinePhoto;
  /** Non-map shop / official link, or legacy maps link when no address yet. */
  link?: { href: string; label: string };
  address?: string;
  /** Google Maps place pin for the address text. */
  mapsHref?: string;
  share?: ShareLink[];
  order?: ReactNode;
  children?: ReactNode;
}) {
  const placeHref = mapsHref ?? (link && isGoogleMapsUrl(link.href) ? link.href : undefined);
  const otherLink = link && /預約|訂位|購票/.test(link.label) ? link : null;
  const hasBelow = Boolean(order || price || children || otherLink || share);

  const below = hasBelow ? (
    <div className="photo-below-full food-details">
        {order ? (
          <div className="restaurant-order mt-1.5">
            <OrderCue label="要點" name={order} />
          </div>
        ) : null}
        {price ? (
          <p className="must-buy-support mt-1.5 text-pretty">
            <MoneyText>{price}</MoneyText>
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
  ) : null;

  return (
    <div
      className="restaurant-card-body"
      data-has-photo={image ? "true" : "false"}
    >
    <div className="content-photo-row photo-side-row">
      <div className="restaurant-card-copy content-photo-copy min-w-0">
        <div className="item-title-row">
          <p className="must-buy-title">{markStations(name)}</p>
        </div>
        {address && placeHref ? (
          <FoodAddressLink address={address} href={placeHref} />
        ) : address ? (
          <p className="food-address mt-1 text-pretty">{address}</p>
        ) : null}
        {hours ? <p className="place-support-meta">{hours}</p> : null}
      </div>
      <FoodPhotoSlot image={image} placeholder={name} />
    </div>
    {below}
    </div>
  );
}


export function OrderCue({
  label,
  name,
}: {
  label?: OrderCueLabel;
  name: ReactNode;
}) {
  const title = <p className="must-buy-title order-cue-name">{typeof name === "string" ? <><CopyName name={name} /><FoodGloss name={name} /></> : markStationsIn(name)}</p>;
  if (!label) {
    return title;
  }
  return (
    <div className="order-cue">
      <p className="order-cue-label">{label}</p>
      {title}
    </div>
  );
}

/** Compact signature-dish card for timeline meals: name + optional photo, no checkbox. */
export function SignatureFood({
  name,
  image,
  href,
  linkLabel: _linkLabel,
  address,
  mapsHref,
  price,
  action,
  photoPlaceholder,
  walk,
  children,
}: {
  walk?: string;
  children?: ReactNode;
  name: ReactNode;
  image?: TimelinePhoto;
  /** @deprecated Prefer mapsHref + address; kept as place-maps fallback. */
  href?: string;
  /** @deprecated Map-icon labels are no longer shown beside the name. */
  linkLabel?: string;
  /** Public street / station address under the name. */
  address?: string;
  /** Google Maps place pin for the address text. */
  mapsHref?: string;
  /** Optional reference price for the named dish. */
  price?: string;
  /** Short cue for the item to ask for; omit when the card is only a shop name. */
  action?: OrderCueLabel;
  /** Text shown in the photo container when there is no photo. Defaults to the name. */
  photoPlaceholder?: string;
}) {
  void _linkLabel;
  const placeHref = mapsHref ?? (href && isGoogleMapsUrl(href) ? href : undefined);

  const priceLine = price ? (
    <p className="must-buy-support mt-1.5 text-pretty">
      <MoneyText>{price}</MoneyText>
    </p>
  ) : null;

  return (
    <div
      className="signature-food food-banner"
      data-has-photo={image ? "true" : "false"}
      data-order-cue={action ?? undefined}
    >
      <div className="content-photo-row photo-side-row">
      <div className="food-banner-body content-photo-copy min-w-0">
        <div className="item-title-row">
          <OrderCue label={action} name={name} />
        </div>
        {address && placeHref ? (
          <FoodAddressLink address={address} href={placeHref} />
        ) : address ? (
          <p className="food-address mt-1 text-pretty">{address}</p>
        ) : null}
      </div>
      <FoodPhotoSlot image={image} placeholder={photoPlaceholder ?? (typeof name === "string" ? name : "餐飲店")} />
      </div>
      {(walk || priceLine || children) && (
        <div className="photo-below-full food-details">
          {walk && <p className="must-buy-support">{markStations(walk)}</p>}
          {priceLine}
          {children}
        </div>
      )}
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

export function FoodCard({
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
  const addressHref = shopIsMap ? entry.shop.href : undefined;
  const belowFoodDetails = <FoodCardDetails entry={entry} />;

  return (
    <article
      className={
        entry.kind === "restaurant"
          ? "food-banner restaurant-option-card alt-option-card"
          : "food-banner alt-option-card"
      }
      data-kind={entry.kind}
      data-has-photo={entry.image ? "true" : "false"}
      data-selected={selected ? "true" : "false"}
      data-order-cue={entry.order ?? (entry.kind === "restaurant" ? "要點" : undefined)}
    >
      <div className="content-photo-row photo-side-row">
      <div className="food-banner-body content-photo-copy min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="item-title-row min-w-0 flex-1">
            <OrderCue label={entry.order ?? (entry.kind === "restaurant" ? "要點" : undefined)} name={entry.item} />
          </div>
          <label className="option-select-hit flex shrink-0 cursor-pointer items-center gap-2 text-sm font-bold">
            <input
              type="checkbox"
              checked={selected}
              onChange={() => foodPeriods.toggle(entry.id, day.id, period)}
              aria-label={entry.item}
            />
          </label>
        </div>
        {entry.address && addressHref ? (
          <FoodAddressLink address={entry.address} href={addressHref} />
        ) : entry.address ? (
          <p className="food-address mt-1 text-pretty">{entry.address}</p>
        ) : null}
        {entry.hours ? <p className="place-support-meta">{entry.hours}</p> : null}
      </div>
      <FoodPhotoSlot image={entry.image} placeholder={entry.shop.label} />
      </div>
      <div className="photo-below-full food-details">{belowFoodDetails}</div>
    </article>
  );
}

function FoodCardDetails({ entry }: { entry: MustBuyEntry }) {
  return (
    <>
        <p className="must-buy-support mt-1.5 text-pretty">
          {markStations(entry.shop.label)}
          {entry.walk ? <> · {markStations(entry.walk)}</> : null}
        </p>
        {entry.price ? (
          <p className="must-buy-support mt-1 text-pretty">
            <MoneyText>{entry.price}</MoneyText>
          </p>
        ) : null}
        {entry.when ? (
          <p className="must-buy-support mt-1 text-pretty">{markStations(entry.when)}</p>
        ) : null}
        {entry.share ? <ShareLinks links={entry.share} /> : null}
    </>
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
