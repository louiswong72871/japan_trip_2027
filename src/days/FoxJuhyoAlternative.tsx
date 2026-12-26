import { useCallback, useId, type KeyboardEvent } from "react";
import { PeriodFoods } from "../components/MustBuy";
import { Timeline } from "../components/Timeline";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { supportPhotos } from "../data/supportPhotos";
import {
  JuhyoDayGuide,
  JuhyoEastDirectPlan,
  JuhyoOnsenTownPlan,
  JuhyoTicketExtras,
  juhyoEastDirectMeta,
  juhyoGoodsItems,
  juhyoMainAfternoonItems,
  juhyoMainMorningItems,
  juhyoOnsenTownMeta,
} from "./JuhyoPlan";

/** 1/14 morning trip-tab id for the 樹冰 alternative (replaces the fox outing that day). */
export const FOX_JUHYO_ID = "donto-morning-juhyo";
/** Separate visit key so the 樹冰 sub-choice on 1/14 never touches the 1/14 早上 trip tab. */
export const FOX_JUHYO_VARIANT_ATTRACTION = "donto-juhyo-variant";

const MAIN = "__main__";

const TABS = [
  { id: MAIN, name: "好天：22番＋Z90", detail: "蔵王ロープウェイ山麓駅、樹氷高原駅、地蔵山頂駅" },
  { id: juhyoEastDirectMeta.id, name: juhyoEastDirectMeta.tabLabel, detail: juhyoEastDirectMeta.tabDetail },
  { id: juhyoOnsenTownMeta.id, name: juhyoOnsenTownMeta.tabLabel, detail: juhyoOnsenTownMeta.tabDetail },
] as const;

export function foxJuhyoVariant(
  savedId: string | null,
): "main" | typeof juhyoEastDirectMeta.id | typeof juhyoOnsenTownMeta.id {
  if (savedId === juhyoEastDirectMeta.id) {
    return juhyoEastDirectMeta.id;
  }
  if (savedId === juhyoOnsenTownMeta.id) {
    return juhyoOnsenTownMeta.id;
  }
  return "main";
}

/**
 * 1/14 備選「樹冰」：沿用 1/13 樹冰日間主線（早上＋下午）及其備選。
 * 1/14 星期四與 1/13 星期三同屬平日，班次相同。
 */
export function FoxJuhyoAlternative() {
  const options = useSelectedOptions();
  const tablistId = useId();
  const saved = options.selectedVisitId({ dayId: "donto", attractionId: FOX_JUHYO_VARIANT_ATTRACTION });
  const variant = foxJuhyoVariant(saved);
  const selectedId = variant === "main" ? MAIN : variant;

  const select = useCallback(
    (id: string) => {
      options.selectVisit({ id, dayId: "donto", attractionId: FOX_JUHYO_VARIANT_ATTRACTION });
    },
    [options],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const order = TABS.map((tab) => tab.id as string);
    const index = Math.max(0, order.indexOf(selectedId));
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % order.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + order.length) % order.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = order.length - 1;
    if (next == null) return;
    event.preventDefault();
    select(order[next] ?? MAIN);
  };

  return (
    <div className="fox-juhyo-alternative space-y-5" data-fox-juhyo-variant={variant}>
      <ul className="day-guide-list">
        <li>取代本日狐狸村；狐狸村與樹冰不可同日</li>
        <li>1/13 仍是樹冰主線；本日改樹冰則與 1/13 重複，僅作風雨／停開備選</li>
      </ul>
      <JuhyoDayGuide />
      <div className="period-trip-tabs-wrap" data-overflow="none">
        <div
          className="period-trip-tabs"
          role="tablist"
          aria-label="樹冰主線或備選"
          onKeyDown={onKeyDown}
        >
          {TABS.map((tab) => {
            const selected = selectedId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${tablistId}-${tab.id}`}
                className="period-trip-tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                data-selected={selected ? "true" : "false"}
                data-fox-juhyo-tab={tab.id}
                onClick={() => select(tab.id)}
              >
                <span className="period-trip-tab-top">
                  <span className="period-trip-tab-name">{tab.name}</span>
                </span>
                {tab.detail ? <span className="period-trip-tab-detail">{tab.detail}</span> : null}
              </button>
            );
          })}
        </div>
      </div>
      <div role="tabpanel" aria-labelledby={`${tablistId}-${selectedId}`}>
        {variant === juhyoEastDirectMeta.id ? (
          <JuhyoEastDirectPlan />
        ) : variant === juhyoOnsenTownMeta.id ? (
          <JuhyoOnsenTownPlan />
        ) : (
          <div className="space-y-5">
            <JuhyoTicketExtras />
            <Timeline items={juhyoMainMorningItems} idScope="fox:早上:樹冰" />
            <Timeline items={juhyoMainAfternoonItems} idScope="fox:下午:樹冰" />
            <PeriodFoods period="下午" items={juhyoGoodsItems} />
          </div>
        )}
      </div>
    </div>
  );
}

export const foxJuhyoTabImage = supportPhotos.juhyo;
