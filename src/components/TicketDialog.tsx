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
  const id = reminder.item.confirmationId;
  const { get } = useConfirmations();

  return (
    <article className="record-check-item" data-status={status} data-ticket-id={id}>
      <div className="min-w-0">
        <p className="ticket-reminder-when">{reminder.whenLabel}</p>
        {reminder.statusLabel ? (
          <p className="ticket-reminder-status" data-kind={reminder.statusKind}>
            {reminder.statusLabel}
          </p>
        ) : null}
        <p className="ticket-reminder-title mt-1">
          {reminder.item.href ? (
            <TextLink href={reminder.item.href}>{reminder.label}</TextLink>
          ) : (
            reminder.label
          )}
        </p>
        {reminder.optional ? (
          <p className="ticket-reminder-note mt-0.5">僅改選備選時須買</p>
        ) : null}
        {reminder.item.saleNote && reminder.item.saleKind !== "already-on-sale" ? (
          <p className="ticket-reminder-note mt-1">{reminder.item.saleNote}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {reminder.item.days.map((day) => {
          const { status } = get(day.optional && day.id === "tokyo17" && (id === "sky" || id === "teamlab") ? id + "-tokyo17" : id);
          return (
            <button
              key={`${id}-${day.id}`}
              type="button"
              className="ticket-day-jump"
              onClick={() => onJump(day.id)}
            >
              {dayButtonLabel(day.id, day.optional)} · {status === "confirmed" ? "已確認" : status === "rejected" ? "已否決" : "待確認"}
            </button>
          );
        })}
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
        在當日時間軸勾選購票紀錄，仍須到官網購票。
      </p>
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`ticket-section-${section.id}`}>
          <h3 id={`ticket-section-${section.id}`} className="ticket-section-title">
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
    <ModalDialog open={open} title="購票提醒" onClose={onClose} maxWidth="36rem">
      <TicketChecklist open={open} onJump={jump} />
    </ModalDialog>
  );
}

