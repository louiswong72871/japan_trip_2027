import { useEffect, useRef } from "react";
import type { DayId } from "../data/pages";
import { prefersReducedMotion } from "../motion/gsap";
import { ModalDialog } from "./ModalDialog";
import { PrepChecklist } from "./PrepDialog";
import { TicketChecklist } from "./TicketDialog";

export type ChecklistFocus = "tickets" | "prep";

export function ChecklistDialog({
  open,
  focus,
  onClose,
  onJumpDay,
}: {
  open: boolean;
  focus: ChecklistFocus;
  onClose: () => void;
  onJumpDay: (id: DayId) => void;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const ticketsRef = useRef<HTMLElement>(null);
  const prepRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const body = bodyRef.current;
    const target = focus === "prep" ? prepRef.current : ticketsRef.current;
    if (!body || !target) {
      return;
    }
    const reduce = prefersReducedMotion();
    const frame = window.requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8;
      body.scrollTo({
        top: Math.max(0, top),
        behavior: reduce ? "auto" : "smooth",
      });
      target.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, focus]);

  const jump = (id: DayId) => {
    onJumpDay(id);
    onClose();
  };

  return (
    <ModalDialog
      open={open}
      title="購票確認與出發準備"
      onClose={onClose}
      widthClass="w-[min(36rem,92vw)]"
      bodyRef={bodyRef}
    >
      <div className="flex flex-col gap-8">
        <section
          ref={ticketsRef}
          id="checklist-tickets"
          tabIndex={-1}
          className="checklist-section"
          aria-labelledby="checklist-tickets-heading"
        >
          <h2 id="checklist-tickets-heading" className="font-serif text-lg font-bold text-fg">
            購票確認
          </h2>
          <div className="mt-3">
            <TicketChecklist open={open} onJump={jump} />
          </div>
        </section>
        <section
          ref={prepRef}
          id="checklist-prep"
          tabIndex={-1}
          className="checklist-section"
          aria-labelledby="checklist-prep-heading"
        >
          <h2 id="checklist-prep-heading" className="font-serif text-lg font-bold text-fg">
            出發準備
          </h2>
          <div className="mt-3">
            <PrepChecklist />
          </div>
        </section>
      </div>
    </ModalDialog>
  );
}
