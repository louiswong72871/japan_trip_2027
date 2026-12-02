import { confirmationItems } from "../data/confirmations";
import { useConfirmations } from "../hooks/useConfirmations";
import { TextLink } from "./TextLink";

export function ConfirmableStatus({
  id,
}: {
  id: string;
  compact?: boolean;
}) {
  const { get, setStatus } = useConfirmations();
  const { item, status, badge } = get(id);
  const confirmed = status === "confirmed";
  const rejected = status === "rejected";

  return (
    <div className="confirm-card" data-status={status}>
      <div className="confirm-card-body">
        <div className="confirm-card-copy">
          {badge === "已核實" ? (
            <p className="confirm-card-badge">{badge}</p>
          ) : null}
          <p className="confirm-card-title">
            {item.href ? <TextLink href={item.href}>{item.label}</TextLink> : item.label}
          </p>
          {item.optional ? (
            <p className="confirm-card-note">僅改選備選時須買</p>
          ) : null}
        </div>
        <div className="confirm-card-actions" role="group" aria-label={`${item.label}的確認`}>
          <label className="confirm-card-choice">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={() => setStatus(id, confirmed ? "pending" : "confirmed")}
              aria-label={`確認${item.label}`}
            />
            確認
          </label>
          <label className="confirm-card-choice">
            <input
              type="checkbox"
              className="confirm-reject"
              checked={rejected}
              onChange={() => setStatus(id, rejected ? "pending" : "rejected")}
              aria-label={`否決${item.label}`}
            />
            否決
          </label>
        </div>
      </div>
    </div>
  );
}

export function DayStatusList({ ids }: { ids: string[] }) {
  return (
    <div className="confirm-card-list">
      {ids.map((id) => (
        <ConfirmableStatus key={id} id={id} />
      ))}
    </div>
  );
}

export function DayTopAlerts({ ids, note }: { ids: string[]; note?: string }) {
  if (ids.length === 0) {
    return null;
  }
  return (
    <section className="day-top-alerts" aria-label="本日待確認">
      <h3 className="day-must-pay-title">待確認</h3>
      {note ? <p className="day-top-alerts-note">{note}</p> : null}
      <div className="day-top-alerts-list">
        {ids.map((id) => (
          <ConfirmableStatus key={id} id={id} />
        ))}
      </div>
    </section>
  );
}

export function GapStatusList() {
  const items = confirmationItems.filter((item) => item.inGaps);
  return (
    <div className="confirm-card-list">
      {items.map((item) => (
        <ConfirmableStatus key={item.id} id={item.id} />
      ))}
    </div>
  );
}
