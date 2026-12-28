"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_PIECES } from "@/lib/logo";

/*
 * Opening animation: a solid screen with the logo cut out of it (the page shows through).
 * The four pieces of the logo fly together on their own, brand-coloured
 * colour then fills the joined logo from the bottom up, and it zooms until it becomes the page. Plays once per visit; a click, tap or key press skips it.
 */
const MID = { x: 259, y: 242.5 }; // optical centre of the artwork
// the zoom flies straight into MID: it sits on the solid middle stem of the mark, this far from its nearest edge
const STEM_HALF = 39;
const WIDTH = 478;
/* where each piece starts from, and when (share of the load) */
const PIECES = [
  { x: -150, y: -110, at: 0 }, // upper arch
  { x: 150, y: 110, at: 0.14 }, // lower hook
  { x: -110, y: 130, at: 0.3 }, // quarter
  { x: 120, y: -130, at: 0.46 }, // square
];

const LOAD = 1050; // pieces join
const FILL = 550; // colour rises inside the joined logo
const HOLD = 650; // fill, then a short rest before the zoom
const ZOOM = 900; // fly through the mark

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * v * (v * (v * 6 - 15) + 10); // slow start, slow landing

export default function Intro() {
  const [gone, setGone] = useState(false);
  const hole = useRef<SVGGElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<SVGGElement>(null);
  const rise = useRef<SVGRectElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("no-intro")) {
      setGone(true);
      return;
    }
    html.classList.add("intro-on");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t0 = 0;
    let raf = 0;

    // tells the page to start its first reveals while the screen is still lifting
    let lifted = false;
    const lift = () => {
      if (lifted) return;
      lifted = true;
      window.dispatchEvent(new Event("intro-lift"));
    };

    const finish = () => {
      lift();
      setGone(true);
      html.classList.remove("intro-on");
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
    };

    const tick = (t: number) => {
      t0 = t0 || t;
      const time = t - t0;
      const load = clamp(time / (reduce ? 400 : LOAD));
      if (reduce && load >= 1) return finish();

      const z = reduce ? 0 : clamp((time - LOAD - HOLD) / ZOOM);
      PIECES.forEach((p, i) => {
        const k = reduce ? 1 : clamp((time / LOAD - p.at) / 0.46);
        const left = Math.pow(1 - k, 4); // quick in, soft landing
        const el = hole.current?.children[i];
        el?.setAttribute("transform", `translate(${p.x * left} ${p.y * left})`);
        el?.setAttribute("opacity", String(clamp(k * 2.5)));
      });
      const w = window.innerWidth;
      const h = window.innerHeight;
      const from = Math.min(w * 0.382, 300) / WIDTH;
      const to = (Math.hypot(w, h) / 2 / STEM_HALF) * 1.15;
      // eased on an exponential scale: the camera starts gently, travels, then settles
      const scale = from * Math.pow(to / from, ease(z));
      // the mark never slides sideways while it grows: the same point stays at the centre of the screen
      const move = `scale(${scale}) translate(${-MID.x} ${-MID.y})`;
      hole.current?.setAttribute("transform", move);
      fill.current?.setAttribute("transform", move);
      // plain flat fill: the clip window rises from the foot of the logo to its top
      const f = clamp((time - LOAD) / FILL);
      const level = 460 - 450 * f * f * (3 - 2 * f);
      rise.current?.setAttribute("y", String(level));
      // the colour clears during the zoom to reveal the page
      const colour = time < LOAD ? 0 : 1 - ease(clamp((z - 0.3) / 0.45));
      fill.current?.setAttribute("opacity", String(colour));
      if (root.current) root.current.style.opacity = String(1 - ease(clamp((z - 0.6) / 0.4)));

      if (z >= 0.35) lift();
      if (z < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    // anyone in a hurry can skip it
    const skip = () => {
      cancelAnimationFrame(raf);
      finish();
    };
    const el = root.current;
    el?.addEventListener("click", skip);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      el?.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
      cancelAnimationFrame(raf);
      html.classList.remove("intro-on");
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className="intro" aria-hidden>
      <svg className="intro__panel" width="100%" height="100%">
        <mask id="intro-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <svg x="50%" y="50%" overflow="visible">
            <g ref={hole} transform={`scale(0.6) translate(${-MID.x} ${-MID.y})`}>
              {LOGO_PIECES.map((d, i) => (
                <path key={i} d={d} fill="#000" opacity="0" />
              ))}
            </g>
          </svg>
        </mask>
        <rect className="intro__bg" width="100%" height="100%" mask="url(#intro-hole)" />
        <svg x="50%" y="50%" overflow="visible">
          <g ref={fill} opacity="0">
            <clipPath id="intro-rise">
              <rect ref={rise} x="0" y="460" width="520" height="480" />
            </clipPath>
            {/* the hairline of the same colour only covers the light edge of the cut-out underneath */}
            <g className="intro__fill" clipPath="url(#intro-rise)">
              {LOGO_PIECES.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </svg>
      </svg>
    </div>
  );
}
