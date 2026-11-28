import type { ReactNode } from "react";

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="table-scroller nb-card overflow-x-auto">
      <table className="w-full min-w-[20rem] border-collapse text-left text-base">
        <thead>
          <tr className="bg-yellow text-ink">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="border-b-[3px] border-ink px-4 py-3 font-bold whitespace-nowrap"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-card" : "bg-cyan/50"}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`border-b border-border/40 px-4 py-3.5 align-top text-pretty ${
                    cellIndex === 0 ? "font-bold text-fg" : "text-fg"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
