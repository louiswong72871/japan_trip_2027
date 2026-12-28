import type { MouseEvent } from "react";

export function selectedTextIn(event: MouseEvent<HTMLElement>) {
  const selection = window.getSelection();
  return event.detail > 0 && selection?.type === "Range" && selection.containsNode(event.currentTarget, true);
}
