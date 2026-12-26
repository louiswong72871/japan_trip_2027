import { markStations } from "./Station";
import { TextLink } from "./TextLink";

export function StationMap({
  src,
  alt,
  caption,
  href,
  linkLabel,
}: {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <figure className="mt-4">
      <div className="overflow-hidden rounded-xl border border-black/20 bg-white">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      {caption || (href && linkLabel) ? (
        <figcaption className="station-map-caption mt-2.5 text-sm text-muted-fg">
          {typeof caption === "string" ? markStations(caption) : caption}
          {caption && href && linkLabel ? " · " : null}
          {href && linkLabel ? <TextLink href={href} className="station-map-link">{markStations(linkLabel)}</TextLink> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
