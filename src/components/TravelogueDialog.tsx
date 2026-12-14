import { travelogueGroups } from "../data/travelogues";
import { dayButtonLabel } from "../data/ticketReminders";
import type { DayId } from "../data/pages";
import { ModalDialog } from "./ModalDialog";
import { TextLink } from "./TextLink";

export function TravelogueList({
  onJump,
}: {
  onJump: (id: DayId) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm leading-relaxed text-muted-fg">
        參考用，不是必做清單。
      </p>
      {travelogueGroups.map((group) => (
        <section key={group.label} aria-labelledby={`travelogue-${group.label}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id={`travelogue-${group.label}`} className="ticket-section-title">
              {group.label}
            </h3>
            {group.dayId ? (
              <button
                type="button"
                className="ticket-day-jump"
                onClick={() => onJump(group.dayId!)}
              >
                {dayButtonLabel(group.dayId)}
              </button>
            ) : null}
          </div>
          <ul className="ticket-reminder-list mt-2 list-none p-0">
            {group.links.map((link) => (
              <li key={link.href} className="record-check-item" data-status="pending">
                <div className="min-w-0">
                  <p className="ticket-reminder-title">
                    <TextLink href={link.href}>{link.title}</TextLink>
                  </p>
                  <p className="ticket-reminder-note mt-0.5">{link.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function TravelogueDialog({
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
    <ModalDialog open={open} title="參考遊記" onClose={onClose} maxWidth="36rem">
      <TravelogueList onJump={jump} />
    </ModalDialog>
  );
}
