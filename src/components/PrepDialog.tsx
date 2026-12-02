import { prepGroups, prepQtyText } from "../data/prep";
import { usePrep } from "../hooks/usePrep";
import { ModalDialog } from "./ModalDialog";

export function PrepChecklist() {
  const { isChecked, toggle } = usePrep();

  return (
    <div className="flex flex-col gap-6">
      {prepGroups.map((group) => (
        <section key={group.id} aria-labelledby={`prep-${group.id}`}>
          <h3 id={`prep-${group.id}`} className="prep-section-title">
            {group.title}
          </h3>
          <ul className="record-check-list mt-2">
            {group.items.map((item) => {
              const done = isChecked(item.id);
              const qtyText = prepQtyText(item);
              const tone = done ? "text-ink/65" : "text-ink";
              return (
                <li key={item.id}>
                  <label
                    className="record-check-item record-check-item-prep"
                    data-status={done ? "confirmed" : "pending"}
                    data-prep-id={item.id}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggle(item.id)}
                      aria-label={
                        qtyText ? `要帶${item.label} ${qtyText}` : `要帶${item.label}`
                      }
                      className="size-4 shrink-0 cursor-pointer accent-fg"
                    />
                    <span className={`record-check-item-prep-label text-sm font-medium ${tone}`}>
                      {item.label}
                    </span>
                    {qtyText ? (
                      <span className={`record-check-item-prep-qty ${tone}`} aria-hidden="true">
                        {qtyText}
                      </span>
                    ) : null}
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function PrepDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <ModalDialog open={open} title="出發準備" onClose={onClose} maxWidth="36rem">
      <PrepChecklist />
    </ModalDialog>
  );
}
