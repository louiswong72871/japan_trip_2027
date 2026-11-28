import { confirmationItems } from "../data/confirmations";
import { useConfirmations } from "../hooks/useConfirmations";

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
      <div className="flex flex-col gap-3">
        <div className="min-w-0">
          {badge === "已核實" ? (
            <p className="text-xs font-bold text-ink">{badge}</p>
          ) : null}
          <p className={`text-base font-bold text-ink${badge === "已核實" ? " mt-1" : ""}`}>
            {item.label}
          </p>
          {item.optional ? (
            <p className="mt-1 text-xs font-bold text-ink/75">僅改選備選時須買</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label={`${item.label}的確認`}>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-ink">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={() => setStatus(id, confirmed ? "pending" : "confirmed")}
              aria-label={`確認${item.label}`}
            />
            確認
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-ink">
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
    <div className="space-y-3">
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
      <h3 className="font-serif text-lg font-bold text-fg">待確認</h3>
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
    <div className="space-y-3">
      {items.map((item) => (
        <ConfirmableStatus key={item.id} id={item.id} />
      ))}
    </div>
  );
}
