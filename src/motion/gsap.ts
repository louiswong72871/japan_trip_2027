import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

gsap.defaults({
  duration: 0.28,
  ease: "power2.out",
});

export const motionDuration = {
  hero: 0.4,
  panel: 0.32,
  modalIn: 0.28,
  modalOut: 0.16,
  expand: 0.28,
  collapse: 0.2,
  introWipe: 1.1,
  introScale: 1.2,
} as const;

export const INTRO_STORAGE_KEY = "sendai-2027-intro-seen";

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasSeenIntro(): boolean {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    /* ignore quota / private mode */
  }
}

/** Short fade/slide. Clears inline styles when the tween ends. */
export function fadeSlideIn(target: gsap.TweenTarget, duration: number): void {
  gsap.killTweensOf(target);
  if (prefersReducedMotion()) {
    gsap.set(target, { clearProps: "opacity,visibility,transform" });
    return;
  }
  gsap.fromTo(
    target,
    { autoAlpha: 0, y: 8 },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      ease: "power2.out",
      clearProps: "opacity,visibility,transform",
    },
  );
}

export { gsap, useGSAP };
