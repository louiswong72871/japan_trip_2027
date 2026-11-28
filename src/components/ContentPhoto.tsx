import { TextLink } from "./TextLink";

export type TimelinePhoto = {
  src: string;
  srcSet: string;
  alt: string;
  caption?: string;
  credit: string;
  license: string;
  href: string;
  objectPosition?: string;
};

export function ContentPhoto({ image }: { image: TimelinePhoto }) {
  return (
    <figure className="content-photo">
      <div className="content-photo-frame riso-photo relative">
        <picture>
          <source srcSet={image.srcSet} type="image/webp" />
          <img
            src={image.src}
            alt={image.alt}
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            style={
              image.objectPosition ? { objectPosition: image.objectPosition } : undefined
            }
          />
        </picture>
      </div>
      <figcaption>
        {image.caption ? <p className="photo-caption">{image.caption}</p> : null}
        <TextLink href={image.href} className="photo-credit">
          照片：{image.credit} · {image.license}
        </TextLink>
      </figcaption>
    </figure>
  );
}
