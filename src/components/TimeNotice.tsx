import type { ReactNode } from "react";
import { markStations, markStationsIn } from "./Station";

export type TimeNoticeItem = {
  time: ReactNode;
  role: string;
  note?: ReactNode;
};

export function TimeNotice({
  lead,
  items,
}: {
  lead?: ReactNode;
  items: TimeNoticeItem[];
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="time-notice-block">
      {lead ? <p className="time-notice-lead">{markStationsIn(lead)}</p> : null}
      <div className={`time-notice-list${items.length > 1 ? " time-notice-list--multi" : ""}`}>
        {items.map((item, index) => (
          <article key={`${item.role}-${index}`} className="time-notice">
            <div className="time-notice-head">
              <p className="time-notice-time">{markStationsIn(item.time)}</p>
              <p className="time-notice-role">{markStations(item.role)}</p>
            </div>
            {item.note ? <p className="time-notice-note">{markStationsIn(item.note)}</p> : null}
          </article>
        ))}
      </div>
    </div>
  );
}
