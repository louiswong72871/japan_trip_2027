import type { DayId } from "../data/pages";
import { isTodoVisibleOnDay } from "../data/todoVisibility";
import { isUserCreatedTodo } from "../data/todos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { useTodos } from "../hooks/useTodos";
import { IconClose } from "./icons";
import { markStations } from "./Station";

export function DayTodos({ dayId }: { dayId: DayId }) {
  const { todosForDay, toggleTodo, removeTodo } = useTodos();
  const options = useSelectedOptions();
  const items = todosForDay(dayId).filter((item) =>
    isTodoVisibleOnDay(item, dayId, options.selectedId),
  );

  return (
    <section aria-labelledby={`todos-${dayId}`}>
      <h3 id={`todos-${dayId}`} className="font-serif text-lg font-bold text-fg">
        紀錄
      </h3>
      {items.length > 0 ? (
        <ul className="nb-card mt-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-3 border-b border-border/40 px-5 py-3 last:border-b-0">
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
      ) : null}
    </section>
  );
}
