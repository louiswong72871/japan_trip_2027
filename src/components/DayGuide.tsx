import { selectedTextIn } from "./textSelection";
import { FoodGloss } from "./FoodGloss";
import { useLayoutEffect, useRef, useState } from "react";
import { days, type DayPage } from "../data/pages";
import { useTodos } from "../hooks/useTodos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { isTodoVisibleOnDay } from "../data/todoVisibility";
import { ModalDialog } from "./ModalDialog";
import { IconChevronLeft, IconChevronRight } from "./icons";

export type GuideMode = "提醒" | "重點";
type Entry = {
  title: string;
  subtitle: string;
  time?: string;
  detail: string[];
  target?: HTMLElement;
  todoId?: string;
  link?: string;
  photo?: string;
  links?: { label: string; href: string }[];
};

// Read only the currently displayed route, including selected alternatives.
export function readDayGuide(mode: GuideMode, root: HTMLElement): Entry[] {
  // Measure all periods together while leaving unselected route alternatives hidden.
  const inactive = Array.from(root.querySelectorAll<HTMLElement>(".period-block[hidden]"));
  try {
    inactive.forEach(panel => { panel.hidden = false; });
    return collectGuide(mode, root);
  } finally {
    inactive.forEach(panel => { panel.hidden = true; });
  }
}

function focusStop(target: HTMLElement) {
  const panel = target.closest<HTMLElement>(".period-block[hidden]");
  if (panel) document.getElementById(panel.getAttribute("aria-labelledby") ?? "")?.click();
  requestAnimationFrame(() => {
    if (!target.isConnected) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  });
}

function collectGuide(mode: GuideMode, root: HTMLElement): Entry[] {
  const result: Entry[] = [];
  const selector = mode === "提醒" ? ".time-notice, .day-guide-heading" : "[data-timeline-node][data-highlight]";
  for (const node of root.querySelectorAll<HTMLElement>(selector)) {
    if (!node.getClientRects().length || node.closest("dialog, [hidden], [aria-hidden=true]")) continue;
    const step = node.closest<HTMLElement>("[data-timeline-node]");
    const period = node.closest<HTMLElement>("[data-period]")?.dataset.period ?? "";
    const text = (query: string) => node.querySelector<HTMLElement>(query)?.innerText.trim() ?? "";
    const title = mode === "重點" ? node.dataset.stopTitle :
      node.matches(".day-guide-heading") ? node.innerText.trim() : text(".time-notice-role");
    if (!title) continue;
    const subtitle = mode === "重點" ? [period, node.dataset.stopTime].filter(Boolean).join(" · ") :
      [text(".time-notice-time"), step?.dataset.stopTitle].filter(Boolean).join(" · ");
    const times = Array.from(node.querySelectorAll<HTMLElement>(".time-list")).flatMap(list => {
      const picked = Array.from(list.querySelectorAll<HTMLInputElement>("input:checked"));
      return picked.length
        ? picked.map(input => input.closest("li")?.innerText.trim() ?? "")
        : Array.from(list.querySelectorAll<HTMLElement>("li[data-recommended]"), li => li.innerText.trim());
    });
    const detail = mode === "重點"
      ? [
          text(".time-list-intro"),
          ...times,
          ...Array.from(node.querySelectorAll<HTMLElement>(".time-notice, .timeline-ticket-mark, .time-list-note"),
            el => el.innerText.trim()),
        ]
      : [node.matches(".day-guide-heading")
          ? node.parentElement?.innerText.replace(title, "").trim() ?? ""
          : text(".time-notice-note")];
    if (mode === "重點" && !detail.some(Boolean)) {
      detail.push(text(".timeline-step-body").split("\n").filter(Boolean).slice(0, 3).join("\n"));
    }
    const scope = node.matches(".day-guide-heading") ? node.parentElement : node;
    const links = Array.from(scope?.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]') ?? [])
      .filter(a => !a.closest("figure") && a.href !== step?.dataset.stopMap && a.innerText.trim())
      .map(a => ({ label: a.innerText.trim(), href: a.href }));
    const time = mode === "重點" ? node.dataset.guideTime ||
      node.dataset.stopTime?.match(/^(?:約 *)?\d{1,2}:\d{2}(?: 前| 後| 起(?=\s|$|；))?/)?.[0] || period : undefined;
    result.push({ title, subtitle, time, photo: node.querySelector<HTMLImageElement>(".content-photo img")?.src,
      links: [...new Map(links.map(a => [a.href, a])).values()], detail: [...new Set(detail.filter(Boolean))],
      target: node, link: step?.dataset.stopMap });
  }
  return result;
}

export function GuideIcon({ mode }: { mode: GuideMode }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    {mode === "提醒" ? <path d="M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 2 4 0" /> :
      <path d="m12 2 3.1 6.4 7 .9-5.1 5 1.3 7-6.3-3.4-6.3 3.4 1.3-7-5.1-5 7-.9z" />}
  </svg>;
}

export function DayGuide({ day, mode, onOpen, onClose }: {
  day: DayPage;
  mode: GuideMode | null;
  onClose: () => void;
  onOpen: (mode: GuideMode) => void;
}) {
  const { todos: allTodos, todosForDay, toggleTodo } = useTodos();
  const options = useSelectedOptions();
  const [wholeTrip, setWholeTrip] = useState(false);
  const [highlights, setHighlights] = useState<Entry[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [selected, select] = useState<Entry | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const source = useRef<string | null>(null);
  const offset = useRef(0);
  const todos = todosForDay(day.id).filter(t => isTodoVisibleOnDay(t, day.id, options.selectedId));
  useLayoutEffect(() => {
    const root = document.getElementById("panel-" + day.id);
    setHighlights(root ? readDayGuide("重點", root) : []);
    if (!mode) return;
    setWholeTrip(false);
    source.current = null;
    offset.current = 0;
    select(null);
    setEntries(root && mode === "提醒" ? readDayGuide(mode, root) : []);
    if (body.current) body.current.scrollTop = 0;
  }, [mode, day.id, options.selectedId]);
  useLayoutEffect(() => {
    const panel = body.current;
    if (!panel || source.current === null) return;
    panel.scrollTop = selected ? 0 : offset.current;
    const target = selected ? panel.querySelector<HTMLElement>(".guide-back")
      : Array.from(panel.querySelectorAll<HTMLElement>("[data-row]")).find(el => el.dataset.row === source.current);
    target?.focus({ preventScroll: true });
    if (!selected) target?.scrollIntoView({ block: "nearest" });
  }, [selected]);
  const taskRows: Entry[] = (wholeTrip ? allTodos : todos).map(t => ({
    title: t.text, todoId: t.id, detail: [],
    subtitle: wholeTrip ? days.filter(d => t.days.includes(d.id)).map(d => d.label.split(" ")[0]).join("、") || "行前" : "當日待辦",
  }));
  const done = (row: Entry) => allTodos.some(t => t.id === row.todoId && t.done);
  const rows: Entry[] = !mode ? [] : mode === "提醒" ? [
    ...taskRows.filter(row => !done(row)),
    ...(wholeTrip ? [] : entries),
    ...taskRows.filter(done),
  ] : highlights;
  const jump = (target: HTMLElement) => {
    onClose();
    const reveal = () => focusStop(target);
    const dialog = body.current?.closest("dialog");
    if (dialog?.open) dialog.addEventListener("close", reveal, { once: true });
    else reveal();
  };
  return <>
    <aside className="trip-rail" aria-label="當日速覽">
      <button onClick={() => onOpen("提醒")} aria-haspopup="dialog">行程提醒</button>
      <button onClick={() => onOpen("重點")} aria-haspopup="dialog">行程重點</button>
      {highlights.map((stop, i) => <button key={i} className="rail-stop" onClick={event => {
        if (selectedTextIn(event)) return;
        if (stop.target) focusStop(stop.target);
      }}><small className="guide-clock">{stop.time}</small><span>{stop.title}</span></button>)}
    </aside>
    <ModalDialog open={!!mode} onClose={onClose} bodyRef={body} title={mode === "提醒" && wholeTrip ? "全旅程待辦" : day.label.split(" ")[0] + "　行程" + (mode ?? "")}>
    {selected ? <section className="guide-detail">
      <button className="guide-back" onClick={() => select(null)}><IconChevronLeft width={18} height={18}/>返回清單</button>
      <h3>{selected.title}<FoodGloss name={selected.title} /></h3>
      <p>{selected.subtitle}</p>
      {selected.detail.map(line => <p key={line}>{line}</p>)}
      {selected.todoId && <label><input type="checkbox" checked={done(selected)} onChange={() => toggleTodo(selected.todoId!)}/>已完成</label>}
      {selected.links?.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
      {selected.link && <a href={selected.link} target="_blank" rel="noreferrer">開啟地圖 ↗</a>}
      {selected.target && <button className="guide-jump" onClick={() => jump(selected.target!)}>查看時間軸位置</button>}
    </section> : <>
      {mode === "提醒" && <div className="guide-scope">
        {["當日提醒", "全旅程待辦"].map((label, i) => <button key={label} aria-pressed={wholeTrip === !!i}
          onClick={() => { setWholeTrip(!!i); if (body.current) body.current.scrollTop = 0; }}>{label}</button>)}
      </div>}
      <ul className="guide-list">
      {rows.map((row, index) => <li key={row.todoId ?? index}>
        <button data-row={row.todoId ?? String(index)} onClick={event => {
          if (selectedTextIn(event)) return;
          offset.current = body.current?.scrollTop ?? 0;
          source.current = row.todoId ?? String(index);
          select(row);
        }}>
          {row.time && <small className="guide-clock">{row.time}</small>}
          {row.photo && <img src={row.photo} alt="" width="64" height="54" />}
          <span>{row.title}<FoodGloss name={row.title} />{!row.time && <small>{done(row) ? "已完成 · " : ""}{row.subtitle}</small>}</span>
          <IconChevronRight width={18} height={18}/>
        </button>
      </li>)}
      {!rows.length && <li>此行程暫無{mode}</li>}
    </ul></>}
  </ModalDialog></>;
}
