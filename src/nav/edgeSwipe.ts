/** Pure helpers for mobile day-nav edge / drawer swipe. */

export const EDGE_ZONE_PX = 24;
export const OPEN_THRESHOLD_PX = 56;
export const CLOSE_THRESHOLD_PX = 56;
/** Horizontal travel must exceed vertical by this factor to count as a swipe. */
export const HORIZONTAL_DOMINANCE = 1.35;

export type SwipeIntent = "open" | "close" | null;

export function shouldStartOpenGesture(clientX: number, edgeZonePx = EDGE_ZONE_PX): boolean {
  return clientX >= 0 && clientX <= edgeZonePx;
}

export function isHorizontalSwipe(
  dx: number,
  dy: number,
  dominance = HORIZONTAL_DOMINANCE,
): boolean {
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ax < 8) {
    return false;
  }
  return ax >= ay * dominance;
}

export function resolveOpenCommit(dx: number, dy: number, threshold = OPEN_THRESHOLD_PX): boolean {
  return isHorizontalSwipe(dx, dy) && dx >= threshold;
}

export function resolveCloseCommit(dx: number, dy: number, threshold = CLOSE_THRESHOLD_PX): boolean {
  return isHorizontalSwipe(dx, dy) && dx <= -threshold;
}

/** Clamp a live drag translate for the closed→open preview (0 = fully open). */
export function openDragTranslate(dx: number, drawerWidth: number): number {
  if (drawerWidth <= 0) {
    return -100;
  }
  const pulled = Math.max(0, Math.min(dx, drawerWidth));
  return ((pulled - drawerWidth) / drawerWidth) * 100;
}

/** Clamp a live drag translate while the open drawer is pulled left (0 = fully open). */
export function closeDragTranslate(dx: number, drawerWidth: number): number {
  if (drawerWidth <= 0) {
    return 0;
  }
  const pulled = Math.max(-drawerWidth, Math.min(0, dx));
  return (pulled / drawerWidth) * 100;
}

export function targetIsScrollableHorizontally(target: EventTarget | null): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    const overflowX = style.overflowX;
    if (
      (overflowX === "auto" || overflowX === "scroll") &&
      node.scrollWidth > node.clientWidth + 1
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}
