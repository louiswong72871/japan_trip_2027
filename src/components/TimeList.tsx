import type { ReactNode } from "react";
import { useSelectedTimes } from "../hooks/useSelectedTimes";
import { moneyLabel } from "./Money";
import { markStationsIn } from "./Station";

function labeled(node: ReactNode): ReactNode {
  return markStationsIn(moneyLabel(node));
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

export function TimeList({
  intro,
  times,
  note,
  selectable = false,
  listId,
  defaultSelectedId,
}: {
  intro?: ReactNode;
  times: TimeListEntry[];
  note?: ReactNode;
  selectable?: boolean;
  listId?: string;
  defaultSelectedId?: string;
}) {
  const selectedTimes = useSelectedTimes();
  const canSelect = Boolean(selectable && listId);
  const selectedId = canSelect
    ? selectedTimes.selectedId(listId!, defaultSelectedId)
    : null;

  const list = (
    <div className="text-base">
      {intro ? <div className="text-pretty text-fg">{labeled(intro)}</div> : null}
      <div className={`time-list-box${intro ? " mt-2" : ""}`}>
      <ul className="time-list m-0 list-none p-0">
        {times.map((item, index) => {
          const entry = isTimeListItem(item)
            ? item
            : { id: undefined as string | undefined, label: item };
          const showCheck = Boolean(canSelect && entry.id);
          const checked = Boolean(showCheck && selectedId === entry.id);

          if (showCheck && entry.id) {
            const itemId = entry.id;
            return (
              <li key={itemId} className="text-pretty text-fg">
                <label className="flex min-w-0 cursor-pointer items-start">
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
                    {labeled(entry.label)}
                  </span>
                </label>
              </li>
            );
          }

          return (
            <li
              key={index}
              className="time-list-item relative ps-4 text-pretty text-fg"
            >
              <span className="font-medium tabular-nums tracking-tight">
                {labeled(entry.label)}
              </span>
            </li>
          );
        })}
      </ul>
      </div>
      {note ? <p className="mt-1.5 text-pretty text-muted-fg">{labeled(note)}</p> : null}
    </div>
  );

  return list;
}
