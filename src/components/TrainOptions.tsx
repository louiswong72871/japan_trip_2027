import { selectedTextIn } from "./textSelection";
import type { ReactNode } from "react";
import { useSelectedTimes } from "../hooks/useSelectedTimes";

export type TrainOption = {
  id: string;
  /** Train type, e.g. 普通 / 快速. */
  train: ReactNode;
  /** Passing-station info already recorded for this train. */
  passing: ReactNode;
};

/**
 * t409: when different trains on the same leg pass different stations,
 * show each train as a selectable option and highlight the train name
 * and its passing stations.
 */
export function TrainOptions({
  listId,
  intro,
  options,
  outro,
}: {
  listId: string;
  intro?: ReactNode;
  options: TrainOption[];
  outro?: ReactNode;
}) {
  const selectedTimes = useSelectedTimes();
  const selectedId = selectedTimes.selectedId(listId);

  return (
    <span className="train-options">
      {intro ? <span className="train-options-intro">{intro}</span> : null}
      <span className="train-options-list" role="group" aria-label="列車選項">
        {options.map((option) => {
          const checked = selectedId === option.id;
          return (
            <label
              key={option.id}
              className="train-option"
              onClick={event => {
                if (selectedTextIn(event)) event.preventDefault();
              }}
              data-selected={checked ? "true" : undefined}
            >
              <span className="time-list-check-hit flex shrink-0 items-center justify-center">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => selectedTimes.toggle(listId, option.id)}
                />
              </span>
              <span className="train-option-text">
                <span className="train-option-name">{option.train}</span>
                <span className="train-option-passing">{option.passing}</span>
              </span>
            </label>
          );
        })}
      </span>
      {outro ? <span className="train-options-outro">{outro}</span> : null}
    </span>
  );
}

