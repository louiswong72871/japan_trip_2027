import { useState, type KeyboardEvent } from "react";
import type { DayId } from "../data/pages";
import { isTodoVisibleOnDay } from "../data/todoVisibility";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { useTodos } from "../hooks/useTodos";
import { Button } from "./Button";

export function DayTodos({ dayId }: { dayId: DayId }) {
  const { todosForDay, addTodo, toggleTodo } = useTodos();
  const options = useSelectedOptions();
  const items = todosForDay(dayId).filter((item) =>
    isTodoVisibleOnDay(item, dayId, options.selectedId),
  );
  const [draft, setDraft] = useState("");

  const submit = () => {
    addTodo(dayId, draft);
    setDraft("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  };

  return (
    <section aria-labelledby={`todos-${dayId}`}>
      <h3 id={`todos-${dayId}`} className="font-serif text-lg font-bold text-fg">
        紀錄
      </h3>
      {items.length > 0 ? (
        <ul className="nb-card mt-3">
          {items.map((item) => (
            <li key={item.id} className="border-b border-border/40 px-5 py-3 last:border-b-0">
              <label className="flex cursor-pointer items-start gap-3">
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
                  {item.text}
                </span>
              </label>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="新增這天的待辦"
          aria-label="新增這天的待辦"
          className="nb-input min-w-0 flex-1 text-base"
        />
        <Button variant="primary" onClick={submit}>
          新增
        </Button>
      </div>
    </section>
  );
}
