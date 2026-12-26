import type { ReactNode } from "react";

export type TicketMarkInfo = {
  /** Price text after 需購票, e.g. "¥3,400" or "$~" when no price is recorded. */
  price: string;
  /** Opening period, when known. */
  hours?: string;
  /** Venue / boarding location, when known. */
  location?: string;
  /** Purchase timing already recorded (sale time), if any. */
  sale?: ReactNode;
  /** Official ticket link, if any. */
  link?: { href: string; label: string };
};

/** Short ticket mark merged from the former 購票確認 list into a timeline step. */
export function TicketMark({ ticket }: { ticket: TicketMarkInfo }) {
  return (
    <div className="timeline-ticket-mark" data-ticket-mark="true">
      <p className="timeline-ticket-mark-main">
        需購票（{ticket.price}）
        {ticket.link ? (
          <>
            {" "}
            <a href={ticket.link.href} target="_blank" rel="noreferrer" className="timeline-ticket-mark-link">
              {ticket.link.label}
            </a>
          </>
        ) : null}
      </p>
      {ticket.hours || ticket.location ? (
        <p className="timeline-ticket-mark-meta">
          {ticket.hours ? <span>開放時間：{ticket.hours}</span> : null}
          {ticket.hours && ticket.location ? <span aria-hidden="true"> · </span> : null}
          {ticket.location ? <span>地點：{ticket.location}</span> : null}
        </p>
      ) : null}
      {ticket.sale ? <p className="timeline-ticket-mark-meta">{ticket.sale}</p> : null}
    </div>
  );
}
