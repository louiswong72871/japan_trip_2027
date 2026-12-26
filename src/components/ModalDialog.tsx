import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type Ref } from "react";
import { gsap, motionDuration, prefersReducedMotion, useGSAP } from "../motion/gsap";
import { Button } from "./Button";

function setDialogFade(node: HTMLDialogElement, value: number) {
  node.style.setProperty("--dialog-fade", String(value));
}

function readDialogFade(node: HTMLDialogElement): number {
  const raw = node.style.getPropertyValue("--dialog-fade");
  const value = Number(raw);
  return raw !== "" && Number.isFinite(value) ? value : 1;
}

function clearDialogMotion(node: HTMLDialogElement) {
  gsap.set(node, { clearProps: "opacity,transform" });
  setDialogFade(node, 1);
}

export function ModalDialog({
  open,
  title,
  onClose,
  children,
  maxWidth = "32rem",
  bodyRef,
  headerActions,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
  bodyRef?: Ref<HTMLDivElement | null>;
  headerActions?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const titleId = useId();
  const lastFocus = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    const node = dialogRef.current;
    if (!node) {
      return;
    }
    timelineRef.current?.kill();
    timelineRef.current = null;

    if (open) {
      if (!node.open) {
        lastFocus.current = document.activeElement as HTMLElement | null;
        node.showModal();
      }
      if (prefersReducedMotion()) {
        clearDialogMotion(node);
        return;
      }
      const fade = { value: 0 };
      setDialogFade(node, 0);
      const timeline = gsap.timeline();
      timeline.fromTo(
        node,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: motionDuration.modalIn,
          ease: "power2.out",
          clearProps: "opacity,transform",
        },
        0,
      );
      timeline.to(
        fade,
        {
          value: 1,
          duration: motionDuration.modalIn,
          ease: "power2.out",
          onUpdate: () => setDialogFade(node, fade.value),
        },
        0,
      );
      timelineRef.current = timeline;
      return;
    }

    if (!node.open) {
      clearDialogMotion(node);
      return;
    }

    if (prefersReducedMotion()) {
      clearDialogMotion(node);
      node.close();
      return;
    }

    const fade = { value: readDialogFade(node) };
    const timeline = gsap.timeline({
      onComplete: () => {
        if (node.open) {
          node.close();
        }
        clearDialogMotion(node);
      },
    });
    timeline.to(
      node,
      {
        opacity: 0,
        y: 6,
        duration: motionDuration.modalOut,
        ease: "power2.in",
      },
      0,
    );
    timeline.to(
      fade,
      {
        value: 0,
        duration: motionDuration.modalOut,
        ease: "power2.in",
        onUpdate: () => setDialogFade(node, fade.value),
      },
      0,
    );
    timelineRef.current = timeline;
  }, { dependencies: [open], scope: dialogRef });

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) {
      return;
    }
    const onCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    const onDialogClose = () => {
      onClose();
      lastFocus.current?.focus();
    };
    node.addEventListener("cancel", onCancel);
    node.addEventListener("close", onDialogClose);
    return () => {
      node.removeEventListener("cancel", onCancel);
      node.removeEventListener("close", onDialogClose);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="nb-card nb-modal text-card-fg"
      style={{ "--nb-modal-max-width": maxWidth } as CSSProperties}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="nb-modal-header flex items-center justify-between gap-3 px-6 pt-6 pb-3 sm:px-7">
        <h2 id={titleId} className="font-serif text-xl font-bold">
          {title}
        </h2>
        <div className="nb-modal-header-actions">
          {headerActions}
          <Button
            variant="ghost"
            type="button"
            className="relative z-10"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
          >
            關閉
          </Button>
        </div>
      </div>
      <div ref={bodyRef} className="nb-modal-body px-6 pt-2 pb-7 sm:px-7">
        {children}
      </div>
    </dialog>
  );
}
