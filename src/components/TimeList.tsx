import { selectedTextIn } from "./textSelection";
import type { ReactNode } from "react";
import { useSelectedTimes } from "../hooks/useSelectedTimes";
import { moneyLabel } from "./Money";
import { markStationsIn } from "./Station";
import {

  markPlatformsIn,
  renderPlatformNote,
  renderRideNote,
} from "./RideHints";

function labeled(node: ReactNode): ReactNode {
  const money = moneyLabel(node);
  return markPlatformsIn(markStationsIn(money));
}

function labelText(node: ReactNode): string {
  return typeof node === "string" ? node : "";
}

export type TimeListItem = {
  id: string;
  label: ReactNode;
};

type TimeListEntry = ReactNode | TimeListItem;

function isTimeListItem(value: TimeListEntry): value is TimeListItem {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "id" in value &&
    "label" in value &&
    typeof (value as TimeListItem).id === "string"
  );
}

function arrivalMinutes(label: ReactNode) {
  const match = labelText(label).match(/^(\d\d):\d\d–(\d\d):(\d\d)/);
  if (!match) return null;
  const hour = Number(match[2]);
  return (hour + (hour < Number(match[1]) ? 24 : 0)) * 60 + Number(match[3]);
}

export function TimeList({
  intro,
  times,
  note,
  selectable = false,
  listId,
  defaultSelectedId,
  referenceTime = defaultSelectedId,
}: {
  intro?: ReactNode;
  times: TimeListEntry[];
  note?: ReactNode;
  selectable?: boolean;
  listId?: string;
  defaultSelectedId?: string;
  /** Scheduled departure used to compare arrival times, independent of checkbox state. */
  referenceTime?: string;
}) {
  const selectedTimes = useSelectedTimes();
  const canSelect = Boolean(selectable && listId);
  const selectedId = canSelect
    ? selectedTimes.selectedId(listId!, defaultSelectedId)
    : null;

  const reference = referenceTime && times.find(item => isTimeListItem(item)
    ? item.id === referenceTime : labelText(item).startsWith(referenceTime + "–"));
  const base = arrivalMinutes(isTimeListItem(reference) ? reference.label : reference);
  const list = (
    <div className="text-base">
      {intro ? <div className="time-list-intro text-pretty text-fg">{labeled(intro)}</div> : null}
      <div className={`time-list-box${intro ? " mt-2" : ""}`}>
      <ul className="time-list m-0 list-none p-0">
        {times.map((item, index) => {
          const entry = isTimeListItem(item)
            ? item
            : { id: undefined as string | undefined, label: item };
          const showCheck = Boolean(canSelect && entry.id);
          const checked = Boolean(showCheck && selectedId === entry.id);

          const arrival = arrivalMinutes(entry.label);
          const delta = base != null && arrival != null ? arrival - base : 0;
          const timing = delta ? <small className="arrival-delta" title="與原定班次的抵達時間差"> {delta > 0 ? "+" : "−"}{Math.abs(delta)} 分</small> : null;
          const lastService = /末班|尾班/.test(labelText(entry.label));
          const recommended = /較穩/.test(labelText(entry.label));
          if (showCheck && entry.id) {
            const itemId = entry.id;
            return (
              <li key={itemId} data-last={lastService || undefined} className="text-pretty text-fg" data-recommended={recommended ? "true" : undefined}>
                <label className="flex min-w-0 cursor-pointer items-start" onClick={event => {
                  if (selectedTextIn(event)) event.preventDefault();
                }}>
                  <span className="time-list-check-hit flex shrink-0 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        selectedTimes.toggle(listId!, itemId, defaultSelectedId)
                      }
                    />
                  </span>
                  <span className="min-w-0 pt-1.5 font-medium tabular-nums tracking-tight">
                    {labeled(entry.label)}{timing}
                    {recommended ? <span className="suitable-time-chip">合適時刻</span> : null}
                  </span>
                </label>
              </li>
            );
          }

          return (
            <li
              key={index}
              data-last={lastService || undefined}
              className="time-list-item relative ps-4 text-pretty text-fg"
              data-recommended={recommended ? "true" : undefined}
            >
              <span className="font-medium tabular-nums tracking-tight">
                {labeled(entry.label)}{timing}
                {recommended ? <span className="suitable-time-chip">合適時刻</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
      </div>
      {note
        ? (renderRideNote(note) ??
          renderPlatformNote(note) ?? (
            <p className="time-list-note mt-1.5 text-pretty text-muted-fg">{labeled(note)}</p>
          ))
        : null}
    </div>
  );

  return list;
}
