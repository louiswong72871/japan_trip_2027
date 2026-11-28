import type { AnchorHTMLAttributes, ReactNode } from "react";
import { IconMap } from "./icons";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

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
      className={`map-link map-icon-link ${className}`.trim()}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      aria-label={label}
    >
      <IconMap />
      <span className="sr-only">（另開新分頁）</span>
    </a>
  );
}

function textFrom(children: ReactNode): string | null {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  return null;
}

export function TextLink({ href, children, className = "", ...props }: Props) {
  const external = href.startsWith("http");
  const maps = isGoogleMapsUrl(href);
  const label = textFrom(children);
  const iconOnly = label !== null && isMapIconLink(href, label);
  const externalProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  const newTab = external ? <span className="sr-only">（另開新分頁）</span> : null;

  if (maps && iconOnly) {
    return (
      <a
        href={href}
        className={`map-link ${className}`.trim()}
        aria-label={label}
        {...externalProps}
        {...props}
      >
        <IconMap />
        {newTab}
      </a>
    );
  }

  if (maps) {
    return (
      <a
        href={href}
        className={`map-text-link ${className}`.trim()}
        {...externalProps}
        {...props}
      >
        {children}
        <IconMap className="map-pin" />
        {newTab}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`cursor-pointer font-semibold text-accent-text underline decoration-2 decoration-fg underline-offset-4 hover:bg-yellow hover:text-ink hover:decoration-ink ${className}`}
      {...externalProps}
      {...props}
    >
      {children}
      {newTab}
    </a>
  );
}
