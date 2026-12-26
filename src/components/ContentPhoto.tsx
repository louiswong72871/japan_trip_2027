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
    </figure>
  );
}

/**
 * Food / shop photo slot. Always renders the photo container; when no photo was
 * found, shows the shop or place name as plain text so it can be searched.
 */
export function FoodPhotoSlot({
  image,
  placeholder,
}: {
  image?: TimelinePhoto;
  placeholder: string;
}) {
  if (image) {
    return <ContentPhoto image={image} />;
  }
  return (
    <figure className="content-photo content-photo--placeholder" data-photo-placeholder="true">
      <div className="content-photo-frame food-photo-placeholder">
        <span className="food-photo-placeholder-text">{placeholder}</span>
      </div>
    </figure>
  );
}
