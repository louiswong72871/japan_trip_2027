import type { AnchorHTMLAttributes, ReactNode } from "react";
import { IconMapPin } from "./icons";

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

/** Compact Google Maps pin that sits directly beside an item title. */
export function MapIconLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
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
  return (
    <a
      href={href}
      className={`text-link${review ? " text-link-review" : ""} ${className}`.trim()}
      {...externalProps}
      {...props}
    >
      {children}
      {newTab}
    </a>
  );
}
