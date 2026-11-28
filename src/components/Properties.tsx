import type { ReactNode } from "react";

export type PropertyItem = {
  label: string;
  value: ReactNode;
};

export function Properties({ items }: { items: PropertyItem[] }) {
  return (
    <dl className="nb-card overflow-hidden">
      {items.map((item, index) => (
        <div
          key={item.label}
          className={`grid gap-1 px-5 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4 sm:px-6 ${
            index % 2 === 0 ? "bg-card" : "bg-muted"
          }`}
        >
          <dt className="text-sm font-bold text-muted-fg">{item.label}</dt>
          <dd className="min-w-0 text-sm text-pretty text-card-fg">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
