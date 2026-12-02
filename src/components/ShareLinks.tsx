import { TextLink } from "./TextLink";

export type ShareLink = {
  href: string;
  label: string;
};

export function ShareLinks({ links }: { links: ShareLink[] }) {
  if (links.length === 0) {
    return null;
  }
  return (
    <p className="share-links mt-4 text-base text-pretty">
      {links.map((link) => (
        <TextLink key={link.href + link.label} href={link.href}>
          {link.label}
        </TextLink>
      ))}
    </p>
  );
}
