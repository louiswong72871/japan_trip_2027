import type { ReactNode } from "react";

export type ConditionCardItem = {
  id: string;
  if: ReactNode;
  then: ReactNode;
};

export function ConditionCards({ items }: { items: ConditionCardItem[] }) {
  return (
    <ul className="condition-list nb-card m-0 list-none overflow-hidden p-0">
      {items.map((item) => (
        <li key={item.id} className="condition-row">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 px-4 py-4 sm:px-5">
            <span className="condition-label">如果</span>
            <div className="min-w-0 pt-0.5 text-base font-medium text-pretty text-fg">{item.if}</div>
            <span className="condition-label" data-kind="then">
              就
            </span>
            <div className="min-w-0 pt-0.5 text-base text-pretty text-fg">{item.then}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
