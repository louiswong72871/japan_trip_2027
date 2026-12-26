import type { AnchorHTMLAttributes, ReactNode } from "react";
import { IconMapPin } from "./icons";
import { isTimetableLabel } from "./RideHints";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

/** Blog / food-review links whose label includes 食評. */
export function isReviewLinkLabel(label: unknown): boolean {
  return typeof label === "string" && label.includes("食評");
}

export function isGoogleMapsUrl(href: string) {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "");
    return (
      (host === "google.com" && url.pathname.includes("/maps")) ||
      host === "maps.google.com" ||
      host === "maps.app.goo.gl" ||
      (host === "goo.gl" && url.pathname.startsWith("/maps"))
    );
  } catch {
    return /google\.com\/maps|maps\.google\.com|maps\.app\.goo\.gl/.test(href);
  }
}

export function isMapIconLink(href: string, label: string) {
  return isGoogleMapsUrl(href) && /^Google\s*地圖/.test(label.trim());
}

/**
 * t382: map links on train / rail route steps show a labelled chip instead of a bare pin.
 * Walking legs ("步行") and place pins keep the small pin.
 */
function isRouteMapLabel(label: string): boolean {
  const text = label.replace(/^Google\s*地圖[：:]\s*/, "");
  if (/步行|徒歩/.test(text)) {
    return false;
  }
  if (/至(南口|東口|霞城|立石寺|輪王寺|五大堂|瑞巌寺|福浦橋|六義園|根津神社|東京鐵塔)$/.test(text)) {
    return false;
  }
  return /(至|往|到).*(駅|站|空港|機場|影城|teamLab|SKY|鐵塔|KITTE|丸の内|大山|酒店|バスターミナル)/.test(text) || /公共交通路線/.test(text);
}

function routeChipText(label: string): string {
  const text = label.replace(/^Google\s*地圖[：:]\s*/, "").trim();
  if (!text) {
    return "路線地圖";
  }
  return /^(路線地圖|地圖)/.test(text) ? text : `地圖：${text}`;

}

/** Compact Google Maps pin that sits directly beside an item title. */
export function MapIconLink({
  href,
  label,
  className = "",
  route: forceRoute = false,
}: {
  href: string;
  label: string;
  className?: string;
  /** Force the labelled route chip (train / rail steps). */
  route?: boolean;
}) {
  const route = forceRoute || isRouteMapLabel(label);
  if (route) {
    return (
      <a
        href={href}
        className={`map-icon-link route-map-chip ${className}`.trim()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}（另開新分頁）`}
      >
        <IconMapPin />
        <span className="route-map-chip-text">{routeChipText(label)}</span>
      </a>
    );
  }
  return (
    <a
      href={href}
      className={`map-icon-link ${className}`.trim()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}（另開新分頁）`}
    >
      <IconMapPin />
    </a>
  );
}

export function TextLink({ href, children, className = "", ...props }: Props) {
  const external = href.startsWith("http");
  const maps = isGoogleMapsUrl(href);
  const externalProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  const newTab = external ? <span className="sr-only">（另開新分頁）</span> : null;

  if (maps) {
    return (
      <a
        href={href}
        className={`map-text-link ${className}`.trim()}
        {...externalProps}
        {...props}
      >
        <span className="map-place-name">{children}</span>
        <IconMapPin />
        {newTab}
      </a>
    );
  }

  const review = isReviewLinkLabel(children);
  const timetable = isTimetableLabel(children);
  return (
    <a
      href={href}
      className={`text-link${review ? " text-link-review" : ""}${timetable ? " timetable-link" : ""} ${className}`.trim()}
      {...externalProps}
      {...props}
    >
      {children}
      {newTab}
    </a>
  );
}
