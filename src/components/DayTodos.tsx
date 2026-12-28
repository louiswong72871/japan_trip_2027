import type { PeriodLabel } from "./Timeline";
import { useState, type KeyboardEvent } from "react";
import type { DayId } from "../data/pages";
import { isTodoVisibleOnDay } from "../data/todoVisibility";
import { isUserCreatedTodo } from "../data/todos";
import { useMoneyRecord } from "../hooks/useMoneyRecord";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { useTodos } from "../hooks/useTodos";
import { Button } from "./Button";
import { IconClose } from "./icons";
import { YenAmount } from "./Money";
import { markStations } from "./Station";

export function DayMoneyRecords({ dayId }: { dayId: DayId }) {
  const { recordsForDay, addRecord, removeRecord } = useMoneyRecord();
  const records = recordsForDay(dayId);
  const [purpose, setPurpose] = useState("");
  const [yen, setYen] = useState("");

  const submit = () => {
    if (addRecord(dayId, purpose, yen)) {
      setPurpose("");
      setYen("");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="day-record-spend" data-day-money-records={dayId}>
      {records.length > 0 ? (
        <ul className="nb-card day-record-spend-list">
          {records.map((record) => (
            <li key={record.id} className="day-record-spend-row">
              <span className="day-record-spend-purpose">{markStations(record.purpose)}</span>
              <span className="day-record-spend-amount"><YenAmount yen={record.yen} /></span>
              <button
                type="button"
                className="todo-remove"
                aria-label={`刪除「${record.purpose}」`}
                onClick={() => removeRecord(record.id)}
              >
                <IconClose width={16} height={16} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="day-record-spend-add">
        <input
          type="text"
          value={purpose}
          onChange={(event) => setPurpose(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="用途"
          aria-label="用途"
          className="nb-input day-record-purpose-input min-w-0 flex-1 text-base"
        />
        <input
          type="text"
          inputMode="numeric"
          value={yen}
          onChange={(event) => setYen(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="日圓金額"
          aria-label="日圓金額"
          className="nb-input day-record-yen-input text-base"
        />
        <Button variant="primary" onClick={submit}>
          新增
        </Button>
      </div>
    </div>
  );
}

const todoPeriod: Partial<Record<string, PeriodLabel>> = {
  tokyo: "下午", teamlab: "下午", gyutan: "晚上", seri: "晚上",
  donto: "晚上", sky: "晚上",
};

export function DayTodos({ dayId, period }: { dayId: DayId; period: PeriodLabel }) {
  const { todosForDay, toggleTodo, removeTodo } = useTodos();
  const options = useSelectedOptions();
  const items = todosForDay(dayId).filter((item) =>
    (todoPeriod[item.id] ?? "早上") === period && isTodoVisibleOnDay(item, dayId, options.selectedId),
  );

  if (!items.length) return null;
  return (
    <section className="period-todos" aria-label={period + "提醒"}>
      <h4>提醒</h4>
      <ul>
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3 border-b border-border/40 last:border-b-0">
            <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleTodo(item.id)}
                className="mt-1 size-4 shrink-0 cursor-pointer accent-fg"
              />
              <span
                className={`min-w-0 text-base ${
                  item.done ? "text-muted-fg line-through" : "text-fg"
                }`}
              >
                {markStations(item.text)}
              </span>
            </label>
            {isUserCreatedTodo(item.id) ? (
              <button
                type="button"
                className="todo-remove"
                aria-label={`刪除「${item.text}」`}
                onClick={() => removeTodo(item.id)}
              >
                <IconClose width={16} height={16} />
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
