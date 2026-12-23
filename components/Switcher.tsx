"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";
import Media from "./Media";

type Item = { label: string; src: string; alt?: string };

/**
 * One frame, several versions of the same section. Every switcher on the page
 * follows the same choice, so picking a version once carries through the case study.
 */
export default function Switcher({ items, ratio }: { items: Item[]; ratio: number }) {
  const [at, setAt] = useState(0);
  const id = useId();

  useEffect(() => {
    const follow = (e: Event) => setAt((e as CustomEvent<number>).detail);
    window.addEventListener("cs-switch", follow);
    return () => window.removeEventListener("cs-switch", follow);
  }, []);

  const pick = (i: number) => window.dispatchEvent(new CustomEvent("cs-switch", { detail: i }));
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (at + step + items.length) % items.length;
    pick(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  };
  const on = at % items.length;

  return (
    <figure className="blk blk--wide sw">
      <div className="sw__tabs" role="tablist" onKeyDown={onKey}>
        {items.map((it, i) => (
          <button key={it.label} type="button" role="tab" id={`${id}t${i}`} aria-selected={i === on} aria-controls={`${id}p`} tabIndex={i === on ? 0 : -1} onClick={() => pick(i)}>
            {it.label}
          </button>
        ))}
      </div>
      <div className="blk__frame sw__frame" role="tabpanel" id={`${id}p`} aria-labelledby={`${id}t${on}`} style={{ aspectRatio: String(ratio) }}>
        {items.map((it, i) => (
          <div className={`sw__slide ${i === on ? "is-on" : ""}`} key={it.src} aria-hidden={i !== on}>
            <Media quality={92} src={it.src} alt={it.alt} sizes="(max-width: 900px) 100vw, 90vw" />
          </div>
        ))}
      </div>
    </figure>
  );
}
