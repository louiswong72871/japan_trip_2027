import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { markStations } from "./Station";

/**
 * t382: platform / boarding-bay mentions (番線, のりば, 月台, "22番上車", "1 番開")
 * are shown as a clear clay badge. Text itself is not changed.
 */
const PLATFORM_RE =
  /(?:[A-Z]\d{1,2}|\d{1,2})\s*番線|(?:[A-Z]\d{1,2}|\d{1,2})\s*番のりば|月台|\d{1,2}\s*番(?=上車|開|のりば)/g;

export function markPlatforms(text: string): ReactNode {
  PLATFORM_RE.lastIndex = 0;
  if (!PLATFORM_RE.test(text)) {
    PLATFORM_RE.lastIndex = 0;
    return markStations(text);
  }
  PLATFORM_RE.lastIndex = 0;
  const out: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = PLATFORM_RE.exec(text)) !== null) {
    if (match.index > cursor) {
      out.push(<Fragment key={`t-${key++}`}>{markStations(text.slice(cursor, match.index))}</Fragment>);
    }
    out.push(
      <span key={`p-${key++}`} className="platform-badge">
        {match[0]}
      </span>,
    );
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) {
    out.push(<Fragment key={`t-${key++}`}>{markStations(text.slice(cursor))}</Fragment>);
  }
  return out;
}

export function markPlatformsIn(node: ReactNode): ReactNode {
  if (node == null || typeof node === "boolean") {
    return node;
  }
  if (typeof node === "string") {
    return markPlatforms(node);
  }
  if (typeof node === "number") {
    return node;
  }
  if (Array.isArray(node)) {
    return Children.map(node, (child) => markPlatformsIn(child));
  }
  if (!isValidElement(node)) {
    return node;
  }
  const props = node.props as { children?: ReactNode; className?: string };
  if (typeof props.className === "string" && props.className.includes("platform-badge")) {
    return node;
  }
  if (props.children == null) {
    return node;
  }
  return cloneElement(node as ReactElement, undefined, markPlatformsIn(props.children));
}

const RECOMMEND_RE = /較穩乘|建議[^。；]*?開/;

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=。)/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function isPlatformSentence(sentence: string): boolean {
  return /番線|のりば/.test(sentence) && !RECOMMEND_RE.test(sentence);
}

/**
 * A TimeList note that recommends a departure ("較穩乘 …" / "建議 … 開") is shown
 * as a suitable-time reminder. Platform sentences in the same note become platform badges.
 * Returns null when the note is ordinary text.
 */
export function renderRideNote(note: ReactNode): ReactNode | null {
  if (typeof note !== "string") {
    return null;
  }
  const sentences = splitSentences(note);
  const recommendIndex = sentences.findIndex((sentence) => RECOMMEND_RE.test(sentence));
  if (recommendIndex < 0) {
    return null;
  }
  const platforms = sentences.filter(
    (sentence, index) => index < recommendIndex && isPlatformSentence(sentence),
  );
  const before = sentences.filter(
    (sentence, index) => index < recommendIndex && !isPlatformSentence(sentence),
  );
  const reminder = sentences.slice(recommendIndex);
  return (
    <div className="ride-note mt-2">
      {platforms.length > 0 ? (
        <p className="platform-line">
          <span className="platform-line-label">月台</span>
          <span className="platform-line-text">{platforms.map((s, i) => <Fragment key={i}>{markPlatforms(s)}</Fragment>)}</span>
        </p>
      ) : null}
      {before.length > 0 ? <p className="ride-note-before">{markPlatforms(before.join(""))}</p> : null}
      <div className="suitable-time" role="note">
        <p className="suitable-time-label">合適時刻</p>
        <p className="suitable-time-text">{markPlatforms(reminder.join(""))}</p>
      </div>
    </div>
  );
}

/** Platform-only notes (e.g. "仙台 14番線開，…") get a 月台 label in front. */
export function renderPlatformNote(note: ReactNode): ReactNode | null {
  if (typeof note !== "string" || !/番線|のりば/.test(note) || RECOMMEND_RE.test(note)) {
    return null;
  }
  return (
    <p className="platform-line platform-line--note mt-2">
      <span className="platform-line-label">月台</span>
      <span className="platform-line-text">{markPlatforms(note)}</span>
    </p>
  );
}

/** Timetable / route-map links for trains and buses. */
export function isTimetableLabel(label: unknown): boolean {
  return typeof label === "string" && /時刻表|時間表|時刻與運賃|構内図|構內圖|路線圖/.test(label);
}

/** Step description that recommends which departure to take. */
export function isRecommendedDeparture(description: string): boolean {
  return /建議[^；]*開/.test(description) || /較穩乘/.test(description);
}

/** Opening-hours text already written as a sight's time chip. */
export function isOpeningHoursText(description: string, title = ""): boolean {
  if (!description) {
    return false;
  }
  if (/月.*\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2}/.test(description)) {
    return true;
  }
  if (/開至|現行\s*\d{1,2}:\d{2}/.test(description)) {
    return true;
  }
  if (/^(平日|週[一二三四五六日土]|土日祝|日祝)\s*\d{1,2}:\d{2}\s*[–-]/.test(description)) {
    return true;
  }
  if (/山麓線\s*\d{1,2}:\d{2}\s*[–-]/.test(description)) {
    return true;
  }
  if (description === "9:00–23:00；最終入場 22:30") {
    return true;
  }
  // Sight lighting / garden hours written as a bare clock range on the time chip.
  if (
    /^\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2}$/.test(description) &&
    /丸の内仲通り|KITTEガーデン|日本橋さくら通り/.test(title)
  ) {
    return true;
  }
  if (/^日沒後至約\s*\d{1,2}:\d{2}/.test(description) && /蔵里|KURA/.test(title)) {
    return true;
  }
  return false;
}

export const OPENING_NOTICE_ROLES = new Set(["營業", "公開", "開園", "開至", "點燈"]);
