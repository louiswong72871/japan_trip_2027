/** Strip tags so itinerary copy can be asserted after station (or money) marks wrap names. */
export function visibleText(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}

export function includesText(html: string, needle: string): boolean {
  return visibleText(html).includes(needle);
}

export function collapsedText(html: string): string {
  return visibleText(html).replace(/\s+/g, "");
}
