import type { ReactNode } from "react";
import { TextLink } from "./TextLink";
import { markStations, markStationsIn } from "./Station";

export type TaxRefundStep = {
  title: string;
  action: ReactNode;
};

export type TaxRefundLink = {
  href: string;
  label: string;
};

export function TaxRefundSteps({
  steps,
  bring,
  links,
  note,
}: {
  steps: TaxRefundStep[];
  bring: string[];
  links?: TaxRefundLink[];
  note?: ReactNode;
}) {
  return (
    <div className="tax-refund-procedure">
      <ol className="tax-refund-steps" aria-label="稅關確認與退稅步驟">
        {steps.map((step, index) => (
          <li key={step.title} className="tax-refund-step">
            <span className="tax-refund-step-num" aria-hidden="true">
              {index + 1}
            </span>
            <div className="tax-refund-step-body">
              <p className="tax-refund-step-title">{markStations(step.title)}</p>
              <div className="tax-refund-step-action">{markStationsIn(step.action)}</div>
            </div>
          </li>
        ))}
      </ol>
      <section className="tax-refund-bring" aria-label="要帶／要留">
        <h4 className="tax-refund-bring-heading">要帶／要留</h4>
        <ul className="tax-refund-bring-list">
          {bring.map((item) => (
            <li key={item}>{markStations(item)}</li>
          ))}
        </ul>
      </section>
      {links && links.length > 0 ? (
        <p className="tax-refund-links">
          {links.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " · " : null}
              <TextLink href={link.href}>{link.label}</TextLink>
            </span>
          ))}
        </p>
      ) : null}
      {note ? <p className="tax-refund-note">{markStationsIn(note)}</p> : null}
    </div>
  );
}
