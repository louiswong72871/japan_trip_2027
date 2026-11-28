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
    <p className="mt-2 text-base text-pretty">
      {links.map((link, index) => (
        <span key={link.href + link.label}>
          {index > 0 ? " · " : null}
          <TextLink href={link.href}>{link.label}</TextLink>
        </span>
      ))}
    </p>
  );
}
