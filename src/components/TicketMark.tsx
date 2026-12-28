import { useConfirmation } from "../hooks/useConfirmations";
import type { ReactNode } from "react";

export function TicketConfirmation({ id, children }: { id: string; children?: ReactNode }) {
  const { status, item, setStatus } = useConfirmation(id);
  const label = item.label;
  return (
    <section className="ticket-confirmation" data-status={status} data-ticket-id={id} aria-label={label + "購票確認"}>
      <strong>購票確認</strong>
      {children}
      <div className="ticket-actions" role="group" aria-label={label}>
        {(["confirmed", "rejected"] as const).map(value => (
          <label key={value}>
            <input type="checkbox" checked={status === value}
              onChange={() => setStatus(id, status === value ? "pending" : value)} />
            {value === "confirmed" ? (id === "harry" ? "已訂票" : "確認") : "否決"}
          </label>
        ))}
      </div>
    </section>
  );
}

export type TicketMarkInfo = {
  confirmationId: string;
  /** Ticket price or availability note. */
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
    <TicketConfirmation id={ticket.confirmationId}>
    <div className="timeline-ticket-mark" data-ticket-mark="true">
      <p className="timeline-ticket-mark-main">
        {ticket.price}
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
    </TicketConfirmation>
  );
}
