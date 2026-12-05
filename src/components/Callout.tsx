import type { ReactNode } from "react";
import { markStations, markStationsIn } from "./Station";

export function Callout({
  lead,
  children,
}: {
  lead: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout" role="note">
      <p className="font-bold">{markStations(lead)}</p>
      <div className="text-pretty">{markStationsIn(children)}</div>
    </aside>
  );
}
