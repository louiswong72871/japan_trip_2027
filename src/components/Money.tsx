import { Fragment, type ReactNode } from "react";
import { yenToHkd } from "../data/fx";

const AMOUNT_UNIT =
  /(約\s*)?(\d{1,3}(?:,\d{3})*(?:\s*[–−ー－-]\s*\d{1,3}(?:,\d{3})*)?)\s*(日圓|円|港元|HKD)/g;

function formatNumber(value: number): string {
  return value.toLocaleString("zh-HK");
}

function CurrencyMark({ symbol }: { symbol: "¥" | "HK$" }) {
  return (
    <span className="money-mark" aria-hidden="true">
      {symbol}
    </span>
  );
}

function AmountFigures({
  values,
  symbol,
  spoken,
}: {
  values: string[];
  symbol: "¥" | "HK$";
  spoken: string;
}) {
  return (
    <span className="money-amount" aria-label={spoken}>
      {values.map((value, index) => (
        <Fragment key={`${value}-${index}`}>
          {index > 0 ? "–" : null}
          <CurrencyMark symbol={symbol} />
          {value}
        </Fragment>
      ))}
    </span>
  );
}

function splitRange(chunk: string): string[] {
  return chunk.split(/\s*[–−ー－-]\s*/).map((part) => part.trim()).filter(Boolean);
}

export function YenAmount({ yen }: { yen: number }) {
  const text = formatNumber(yen);
  return <AmountFigures values={[text]} symbol="¥" spoken={`${text} 日圓`} />;
}

export function HkdAmount({ yen }: { yen: number }) {
  const text = formatNumber(yenToHkd(yen));
  return <AmountFigures values={[text]} symbol="HK$" spoken={`約 ${text} 港元`} />;
}

export function MoneyText({ children }: { children: ReactNode }) {
  return (
    <span className="money">
      {typeof children === "string" ? highlightYen(children) : children}
    </span>
  );
}

export function MoneyAmount({
  yen,
  approx,
  range,
  showHkd = true,
}: {
  yen?: number;
  approx?: boolean;
  range?: { min: number; max: number };
  showHkd?: boolean;
}) {
  if (range) {
    const yenSpoken = `${formatNumber(range.min)}–${formatNumber(range.max)} 日圓`;
    const hkdMin = formatNumber(yenToHkd(range.min));
    const hkdMax = formatNumber(yenToHkd(range.max));
    const showApprox = approx !== false;
    return (
      <span className="money">
        {showApprox ? "~" : null}
        <AmountFigures
          values={[formatNumber(range.min), formatNumber(range.max)]}
          symbol="¥"
          spoken={showApprox ? `約 ${yenSpoken}` : yenSpoken}
        />
        {showHkd ? (
          <span className="money-hkd">
            （約{" "}
            <AmountFigures
              values={[hkdMin, hkdMax]}
              symbol="HK$"
              spoken={`約 ${hkdMin}–${hkdMax} 港元`}
            />
            ）
          </span>
        ) : null}
      </span>
    );
  }
  if (yen == null) {
    return null;
  }
  return (
    <span className="money">
      {approx ? "~" : null}
      <YenAmount yen={yen} />
      {showHkd ? (
        <span className="money-hkd">
          （約 <HkdAmount yen={yen} />）
        </span>
      ) : null}
    </span>
  );
}

export function highlightYen(text: string): ReactNode {
  if (!/(日圓|円|港元|HKD)/.test(text)) {
    return text;
  }
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let index = 0;
  const pattern = new RegExp(AMOUNT_UNIT, "g");
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }
    const approx = match[1] ?? "";
    const values = splitRange(match[2]);
    const unit = match[3];
    const isHkd = unit === "港元" || unit === "HKD";
    if (approx) {
      nodes.push(approx);
    }
    nodes.push(
      <AmountFigures
        key={`money-${index}`}
        values={values}
        symbol={isHkd ? "HK$" : "¥"}
        spoken={match[0]}
      />,
    );
    index += 1;
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes.length === 1 && typeof nodes[0] === "string" ? nodes[0] : nodes;
}

export function moneyLabel(node: ReactNode): ReactNode {
  return typeof node === "string" ? highlightYen(node) : node;
}

