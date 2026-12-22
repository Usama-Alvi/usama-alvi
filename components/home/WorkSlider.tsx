"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");
import Media from "../Media";
import { Arrow } from "../Text";

/** Selected work as a horizontal slider: prev / next arrows and a progress bar. */
export default function WorkSlider({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [prog, setProg] = useState(0);

  const slides = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProg(max > 0 ? t.scrollLeft / max : 0);
    // the active card is the one whose left edge is nearest the track's starting line
    const all = slides();
    let best = 0;
    let d = Infinity;
    all.forEach((el, i) => {
      const dist = Math.abs(el.offsetLeft - all[0].offsetLeft - t.scrollLeft);
      if (dist < d) {
        d = dist;
        best = i;
      }
    });
    setIdx(max > 0 && t.scrollLeft >= max - 4 ? slides().length - 1 : best);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (i: number) => {
    const t = track.current;
    const el = slides()[Math.max(0, Math.min(projects.length - 1, i))];
    if (!t || !el) return;
    t.scrollTo({ left: el.offsetLeft - slides()[0].offsetLeft, behavior: "smooth" });
  };

  return (
    <div className="ws">
      <div className="ws__track" ref={track} onScroll={update} tabIndex={0} aria-label="Selected case studies">
        {projects.map((p, i) => (
          <article key={p.slug} className={`ws__card scard--${p.theme ?? "light"}`} style={{ "--i": i } as CSSProperties}>
            <Link href={`/work/${p.slug}`} className="ws__link" data-cursor="View case">
              <div className="ws__info">
                <div className="scard__row">
                  <span className="scard__num">
                    {pad(i + 1)}/{pad(projects.length)}
                  </span>
                  <span className="scard__cat">
                    {p.category} · {p.platform}
                  </span>
                </div>
                <div className="ws__mid">
                <h3 className="scard__title">{p.title}</h3>
                <p className="scard__sum">{p.summary}</p>
                {p.services && (
                  <ul className="scard__tags">
                    {p.services.slice(0, 3).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
                </div>
              </div>
              <div className="ws__img" data-fit="fill">
                {/* full-bleed: the design itself, without the padded canvas */}
                <Media src={p.thumb ?? p.banner ?? p.cover} alt={p.title} sizes="(max-width: 900px) 90vw, 60vw" quality={92} />
                <span className="ws__go" aria-hidden>
                  <Arrow />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="ws__bar wrap">
        <span className="ws__count">
          {pad(idx + 1)} <em>/ {pad(projects.length)}</em>
        </span>
        <span className="ws__prog" aria-hidden>
          <span style={{ transform: `scaleX(${Math.max(0.08, prog)})` }} />
        </span>
        <div className="ws__btns">
          <button type="button" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous project">
            <Arrow dir="w" />
          </button>
          <button type="button" onClick={() => go(idx + 1)} disabled={idx === projects.length - 1} aria-label="Next project">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
