import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

export const STATION_CLASS = "station-name";

/** Visible mark for a bus, metro, or railway station name. */
export function Station({ children }: { children: ReactNode }) {
  return <span className={STATION_CLASS}>{children}</span>;
}

/**
 * Shop / hotel phrases that contain 駅 or 駅前 but are not stations.
 * Matched before station names so 仙台駅前本店 is not split.
 */
const NON_STATION_PHRASES = [
  "リッチモンドホテルプレミア仙台駅前",
  "たんや善治郎 仙台駅前本店",
  "たんや善治郎仙台駅前本店",
  "たんや善治郎駅前本店",
  "善治郎仙台駅前本店",
  "善治郎駅前本店",
  "味の牛たん喜助 駅前中央本店",
  "喜助 駅前中央本店",
  "喜助駅前中央本店",
  "かき松島こうは 松島海岸駅前店",
  "ずんだ茶寮 松島海岸駅店",
  "ずんだ茶寮 仙台駅ずんだ小径店",
  "仙台駅ずんだ小径店",
  "松島海岸駅前店",
  "松島海岸駅店",
  "仙台駅前本店",
  "駅前中央本店",
  "牛たん炭焼 利久 西口本店",
  "利久 西口本店",
].sort((a, b) => b.length - a.length || a.localeCompare(b));

/**
 * Explicit station / stop / terminal names. Longest match wins.
 * Do not add bare 駅、站、西口, or generic 到站／入站.
 */
const STATION_NAMES = [
  "沙田市中心巴士總站",
  "バスターミナル東京八重洲",
  "蔵王温泉バスターミナル",
  "蔵王ロープウェイ山麓駅",
  "蔵王中央ロープウェイ温泉駅",
  "青葉通り旧エデン 22番",
  "JR松島海岸駅",
  "JR仙台駅西口",
  "JR仙台駅",
  "JR東京駅",
  "仙台空港駅",
  "仙台駅西口",
  "仙台駅東口",
  "仙台駅前",
  "仙台駅",
  "仙台站西口",
  "仙台站前",
  "仙台站",
  "あおば通出口 1",
  "あおば通出口",
  "あおば通駅",
  "勾当台公園駅",
  "山形駅西口",
  "山形駅東口",
  "山形駅前",
  "山形駅",
  "山形站東口",
  "山形站前",
  "山形站",
  "白石蔵王駅前",
  "白石蔵王駅",
  "白石駅",
  "蔵王山麓駅",
  "山麓駅",
  "樹氷高原駅",
  "地蔵山頂駅",
  "松島海岸駅前",
  "松島海岸駅",
  "東京駅丸の内南口",
  "東京駅八重洲側",
  "丸の内南口",
  "東京駅",
  "大山駅南口",
  "大山駅",
  "豊島園駅",
  "池袋駅",
  "川越駅",
  "本川越駅",
  "川越市駅",
  "森林公園駅",
  "浅草駅",
  "上野駅",
  "渋谷駅",
  "日暮里駅",
  "豐洲駅",
  "豊洲駅",
  "新豐洲駅",
  "新豊洲駅",
  "武蔵嵐山駅",
  "片瀬江ノ島駅",
  "鎌倉駅",
  "長瀞駅",
  "成田空港駅",
  "成田駅",
  "巴士總站",
  "南口巴士站",
  "西口巴士站",
  "A02番のりば",
  "22番",
  "大正ろまん館",
  "大正浪漫館",
].sort((a, b) => b.length - a.length || a.localeCompare(b));

type Range = { start: number; end: number };

function collectRanges(text: string, phrases: readonly string[]): Range[] {
  const ranges: Range[] = [];
  for (const phrase of phrases) {
    let from = 0;
    while (from < text.length) {
      const start = text.indexOf(phrase, from);
      if (start < 0) {
        break;
      }
      ranges.push({ start, end: start + phrase.length });
      from = start + phrase.length;
    }
  }
  return ranges;
}

function overlaps(start: number, end: number, ranges: readonly Range[]): boolean {
  return ranges.some((range) => start < range.end && end > range.start);
}

function isShopFollow(text: string, end: number): boolean {
  return /^(前)?(本)?店/.test(text.slice(end));
}

function isHotelLead(text: string, start: number): boolean {
  const lead = text.slice(Math.max(0, start - 16), start);
  return /ホテル(プレミア)?$/.test(lead) || /プレミア$/.test(lead);
}

function isDigitLead(text: string, start: number): boolean {
  return start > 0 && /[0-9]/.test(text.charAt(start - 1));
}

type StationPart = { type: "text" | "station"; value: string };

export function splitStations(text: string): StationPart[] {
  if (!text) {
    return [{ type: "text", value: text }];
  }
  const protectedRanges = collectRanges(text, NON_STATION_PHRASES);
  const parts: StationPart[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    let matched: { name: string; start: number } | null = null;
    for (const name of STATION_NAMES) {
      const start = text.indexOf(name, cursor);
      if (start < 0) {
        continue;
      }
      const end = start + name.length;
      if (overlaps(start, end, protectedRanges)) {
        continue;
      }
      if (isShopFollow(text, end) || isHotelLead(text, start)) {
        continue;
      }
      if (name === "22番" && isDigitLead(text, start)) {
        continue;
      }
      if (!matched || start < matched.start || (start === matched.start && name.length > matched.name.length)) {
        matched = { name, start };
      }
    }
    if (!matched) {
      parts.push({ type: "text", value: text.slice(cursor) });
      break;
    }
    if (matched.start > cursor) {
      parts.push({ type: "text", value: text.slice(cursor, matched.start) });
    }
    parts.push({ type: "station", value: matched.name });
    cursor = matched.start + matched.name.length;
  }
  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

/** Wrap known station names in a string. Shop / hotel 駅前 names stay plain. */
export function markStations(text: string): ReactNode {
  const parts = splitStations(text);
  if (parts.length === 1 && parts[0]?.type === "text") {
    return text;
  }
  return parts.map((part, index) =>
    part.type === "station" ? <Station key={`station-${index}`}>{part.value}</Station> : part.value,
  );
}

function isStationElement(node: ReactElement): boolean {
  return node.type === Station;
}

/** Walk a React tree and mark station names in text nodes. */
export function markStationsIn(node: ReactNode): ReactNode {
  if (node == null || typeof node === "boolean") {
    return node;
  }
  if (typeof node === "string") {
    return markStations(node);
  }
  if (typeof node === "number") {
    return node;
  }
  if (Array.isArray(node)) {
    return Children.map(node, (child) => markStationsIn(child));
  }
  if (!isValidElement(node)) {
    return node;
  }
  if (isStationElement(node)) {
    return node;
  }
  const props = node.props as { children?: ReactNode };
  if (props.children == null) {
    return node;
  }
  return cloneElement(node, undefined, markStationsIn(props.children));
}
