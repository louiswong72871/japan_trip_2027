import { useMemo } from "react";
import {
  dayButtonLabel,
  listTicketReminders,
  TICKET_SECTION_LABELS,
  type ResolvedTicketReminder,
} from "../data/ticketReminders";
import type { DayId } from "../data/pages";
import { useConfirmations } from "../hooks/useConfirmations";
import { ModalDialog } from "./ModalDialog";
import { TextLink } from "./TextLink";

function TicketRow({
  reminder,
  onJump,
}: {
  reminder: ResolvedTicketReminder;
  onJump: (id: DayId) => void;
}) {
  const { get, setStatus } = useConfirmations();
  const { status } = get(reminder.item.confirmationId);
  const confirmed = status === "confirmed";
  const rejected = status === "rejected";
  const id = reminder.item.confirmationId;

  return (
    <article className="record-check-item" data-status={status} data-ticket-id={id}>
      <div className="min-w-0">
        <p className="text-xs font-bold text-ink/80">{reminder.whenLabel}</p>
        <p className="ticket-reminder-status" data-kind={reminder.statusKind}>
          {reminder.statusLabel}
        </p>
        <p className="mt-1 text-base font-bold text-ink">{reminder.label}</p>
        {reminder.optional ? (
          <p className="mt-0.5 text-xs font-bold text-ink/75">僅改選備選時須買</p>
        ) : null}
        {reminder.item.saleNote && reminder.item.saleKind !== "already-on-sale" ? (
          <p className="mt-1 text-xs leading-snug text-ink/80">{reminder.item.saleNote}</p>
        ) : null}
        {reminder.item.href && reminder.item.linkLabel ? (
          <p className="mt-1.5 text-sm">
            <TextLink href={reminder.item.href}>{reminder.item.linkLabel}</TextLink>
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {reminder.item.days.map((day) => (
          <button
            key={`${id}-${day.id}`}
            type="button"
            className="ticket-day-jump"
            onClick={() => onJump(day.id)}
          >
            {dayButtonLabel(day.id, day.optional)}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label={`${reminder.label}的確認`}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-ink">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={() => setStatus(id, confirmed ? "pending" : "confirmed")}
            aria-label={`確認${reminder.label}`}
          />
          確認
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-ink">
          <input
            type="checkbox"
            className="confirm-reject"
            checked={rejected}
            onChange={() => setStatus(id, rejected ? "pending" : "rejected")}
            aria-label={`否決${reminder.label}`}
          />
          否決
        </label>
      </div>
    </article>
  );
}

export function TicketChecklist({
  open,
  onJump,
}: {
  open: boolean;
  onJump: (id: DayId) => void;
}) {
  const reminders = useMemo(() => listTicketReminders(new Date()), [open]);
  const sections = (["on-sale", "scheduled", "flex"] as const)
    .map((section) => ({
      id: section,
      label: TICKET_SECTION_LABELS[section],
      items: reminders.filter((item) => item.section === section),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm leading-relaxed text-muted-fg">
        按須購買／開賣時間由先到後排列。開賣時點只採用行程裡已核實的資料；沒有固定開賣日的放在「盡早確認／出發前」。狀態以本機目前日期計算。
      </p>
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`ticket-section-${section.id}`}>
          <h3 id={`ticket-section-${section.id}`} className="font-serif text-base font-bold text-fg">
            {section.label}
          </h3>
          <div className="ticket-reminder-list mt-2">
            {section.items.map((item) => (
              <TicketRow key={item.item.confirmationId} reminder={item} onJump={onJump} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function TicketDialog({
  open,
  onClose,
  onJumpDay,
}: {
  open: boolean;
  onClose: () => void;
  onJumpDay: (id: DayId) => void;
}) {
  const jump = (id: DayId) => {
    onJumpDay(id);
    onClose();
  };

  return (
    <ModalDialog open={open} title="購票確認" onClose={onClose} maxWidth="36rem">
      <TicketChecklist open={open} onJump={jump} />
    </ModalDialog>
  );
}

