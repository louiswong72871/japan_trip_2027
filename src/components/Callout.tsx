import type { ReactNode } from "react";

export function Callout({
  lead,
  children,
}: {
  lead: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout" role="note">
      <p className="font-bold">{lead}</p>
      <div className="text-pretty">{children}</div>
    </aside>
  );
}
