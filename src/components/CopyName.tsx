import { Fragment, useEffect, useRef, useState } from "react";
import { selectedTextIn } from "./textSelection";

async function copyText(name: string) {
  try {
    await navigator.clipboard.writeText(name);
  } catch {
    const field = document.createElement("textarea");
    field.value = name;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    const active = document.activeElement;
    (active?.closest("dialog") ?? document.body).append(field);
    try {
      field.select();
      if (!document.execCommand("copy")) throw new Error("Copy failed");
    } finally {
      field.remove();
      if (active instanceof HTMLElement) active.focus({ preventScroll: true });
    }
  }
}

function CopyPart({ name }: { name: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return <>
    <button type="button" className="copy-name" aria-label={"複製" + name} title="複製名稱"
      onClick={async event => {
        event.stopPropagation();
        if (selectedTextIn(event)) return;
        try {
          await copyText(name);
          setStatus(" 已複製");
        } catch {
          setStatus(" 請選取名稱手動複製");
        }
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setStatus(""), 2000);
      }}>{name}</button>
    <span className="copy-status" role="status">{status}</span>
  </>;
}

export function CopyName({ name }: { name: string }) {
  return <>{name.split(/([／、])/).map((part, index) => (
    <Fragment key={index}>{index % 2 ? part : <CopyPart name={part.trim()} />}</Fragment>
  ))}</>;
}
