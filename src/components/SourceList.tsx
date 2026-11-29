import { useState } from "react";
import type { RefLink } from "../data/refs";
import { Button } from "./Button";
import { ModalDialog } from "./ModalDialog";
import { TextLink } from "./TextLink";

function SourceEntries({ links }: { links: RefLink[] }) {
  return (
    <ol className="source-list list-decimal space-y-2 pl-6 text-base">
      {links.map((link) => (
        <li key={link.href + link.title} className="ps-1">
          <TextLink href={link.href}>{link.title}</TextLink>
          <span className="text-muted-fg">
            {" "}
            · {link.site} · {link.date}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function SourceList({ links }: { links: RefLink[] }) {
  const [open, setOpen] = useState(false);
  if (links.length === 0) {
    return null;
  }

  return (
    <div className="source-dialog-control">
      <Button
        variant="ghost"
        type="button"
        className="source-dialog-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        參考來源
      </Button>
      <ModalDialog open={open} title="參考來源" onClose={() => setOpen(false)} maxWidth="36rem">
        <SourceEntries links={links} />
      </ModalDialog>
    </div>
  );
}
