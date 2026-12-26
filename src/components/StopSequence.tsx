import { Station } from "./Station";

export type StopRole = "上車" | "途經" | "落車";

export type SequenceStop = {
  role: StopRole;
  name: string;
};

/** Compact on-timeline bus stop roles: board, pass through (do not alight), alight. */
export function StopSequence({ stops }: { stops: readonly SequenceStop[] }) {
  return (
    <ol className="stop-sequence" aria-label="停站次序">
      {stops.map((stop, index) => (
        <li key={`${stop.role}-${stop.name}`} className="stop-sequence-item" data-stop-role={stop.role}>
          {index > 0 ? (
            <span className="stop-sequence-arrow" aria-hidden="true">
              →
            </span>
          ) : null}
          <span className="stop-sequence-role">{stop.role}</span>
          <Station>{stop.name}</Station>
        </li>
      ))}
    </ol>
  );
}
