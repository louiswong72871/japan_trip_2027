import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { fadeSlideIn, gsap, motionDuration, prefersReducedMotion } from "../motion/gsap";

type TabPanelMotionProps = {
  activeKey: string;
  children: ReactNode;
} & ComponentProps<"div">;

/** Fade/slide incoming tab content and tween height so the swap is not a hard insert. */
export function TabPanelMotion({
  activeKey,
  children,
  className,
  ...props
}: TabPanelMotionProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prevHeight = useRef<number | null>(null);
  const firstPaint = useRef(true);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) {
      return;
    }

    const nextHeight = outer.scrollHeight;
    const fromHeight = prevHeight.current;
    prevHeight.current = nextHeight;

    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }

    if (prefersReducedMotion()) {
      gsap.killTweensOf([outer, inner]);
      gsap.set([outer, inner], { clearProps: "opacity,visibility,transform,height" });
      return;
    }

    fadeSlideIn(inner, motionDuration.panel);
    if (fromHeight != null && Math.abs(fromHeight - nextHeight) > 1) {
      gsap.fromTo(
        outer,
        { height: fromHeight },
        {
          height: nextHeight,
          duration: motionDuration.panel,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(outer, { clearProps: "height" });
          },
        },
      );
    }
  }, [activeKey]);

  return (
    <div ref={outerRef} className={className} data-tab-panel-key={activeKey} {...props}>
      <div ref={innerRef} className="tab-panel-motion-inner">
        {children}
      </div>
    </div>
  );
}
