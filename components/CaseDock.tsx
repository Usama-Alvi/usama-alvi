"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

/** Reading progress and side ticks for the story layout. */
export default function CaseDock({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [show, setShow] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.querySelector(".cs");
    const onScroll = () => {
      const r = root?.getBoundingClientRect();
      if (r && bar.current) {
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        bar.current.style.transform = `scaleX(${p})`;
      }
      setShow(!!r && r.top < -360 && r.bottom > window.innerHeight * 0.7);
      let cur = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = it.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <>
      <span className="cs-progress" aria-hidden>
        <span ref={bar} />
      </span>
      <nav className={`cs-ticks ${show ? "is-on" : ""}`} aria-label="Sections">
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} className={it.id === active ? "on" : ""} aria-label={it.label}>
            <i />
            <span>{it.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
