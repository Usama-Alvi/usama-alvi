/**
 * Motion engine — tiny, dependency-free.
 * Everything is driven by data-attributes in the markup, so pages stay
 * server-rendered and you never need to touch this file to add a project.
 *
 *  data-reveal[="up|fade|scale|clip|chars"]  → adds .is-in when scrolled into view
 *  data-progress[="pin"]                      → sets --p (0→1) while the element scrolls past
 *  data-parallax="0.15"                       → vertical parallax
 *  data-scrub                                 → words (.w) light up as you scroll
 *  data-stack-card                            → sticky cards that shrink as the next arrives
 *  data-hscroll / data-hscroll-track          → pinned horizontal scroll (desktop)
 *  data-marquee[data-dir="-1"]                → endless band, speeds up with scroll velocity
 *  data-count="50" data-suffix="+"            → count-up number
 *  data-magnetic / data-tilt / data-cursor="View"
 *  data-fit[data-fit-max="40"]                → giant text that fills its container width (max in vh)
 */

type Cleanup = () => void;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function initMotion(): Cleanup {
  if (typeof window === "undefined") return () => {};
  const html = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const cleanups: Cleanup[] = [];
  const on = <K extends keyof WindowEventMap>(
    el: Window | Element | Document,
    ev: K | string,
    fn: (e: any) => void,
    opts?: AddEventListenerOptions,
  ) => {
    el.addEventListener(ev, fn, opts);
    cleanups.push(() => el.removeEventListener(ev, fn, opts));
  };
  const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
    Array.from(root.querySelectorAll<T & Element>(sel)) as unknown as T[];

  html.classList.add("js");
  html.classList.remove("menu-open");

  /* ── Reveal on scroll ─────────────────────────────── */
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
        const count = e.target.matches("[data-count]") ? [e.target] : $$("[data-count]", e.target);
        count.forEach((c) => countUp(c as HTMLElement));
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0 },
  );
  const vh0 = window.innerHeight;

  /* while the opening counter (components/Intro) is up, hold the first reveals until the screen lifts */
  const introHold = !reduce && !html.classList.contains("no-intro") && document.querySelector(".intro") ? 5300 : 0;

  $$("[data-reveal], [data-count]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!reduce && r.top < vh0 && r.bottom > -60 && !el.closest("[data-archive] [data-cat]")) {
      // already on screen at load → reveal right away (staggered by CSS --d)
      const go = () => {
        requestAnimationFrame(() => io.observe(el));
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
      };
      if (introHold) setTimeout(go, introHold);
      else go();
      return;
    }
    if (reduce) {
      el.classList.add("is-in");
      if (el.matches("[data-count]")) (el as HTMLElement).textContent = el.getAttribute("data-count")! + (el.getAttribute("data-suffix") ?? "");
    } else io.observe(el);
  });
  cleanups.push(() => io.disconnect());

  function countUp(el: HTMLElement) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const to = parseFloat(el.dataset.count || "0");
    const suffix = el.dataset.suffix ?? "";
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const k = clamp((t - t0) / dur);
      const eased = 1 - Math.pow(2, -10 * k);
      el.textContent = Math.round(to * (k === 1 ? 1 : eased)) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ── Fit giant text to container width ─────────────── */
  const fits = $$("[data-fit]");
  const fit = () =>
    fits.forEach((el) => {
      const inner = el.firstElementChild as HTMLElement | null;
      if (!inner) return;
      el.style.fontSize = "100px";
      const w = inner.getBoundingClientRect().width;
      const target = el.clientWidth * parseFloat(el.dataset.fit || "1");
      if (w <= 0) return;
      let size = (100 * target) / w;
      const maxVh = parseFloat(el.dataset.fitMax || "0");
      if (maxVh) size = Math.min(size, (maxVh * window.innerHeight) / 100);
      el.style.fontSize = `${size}px`;
    });
  fit();
  if ("fonts" in document) (document as any).fonts.ready.then(fit);
  on(window, "resize", fit);

  /* ── Header: scrolled / hide on scroll down ──────── */
  const header = document.querySelector<HTMLElement>("[data-header]");
  let lastY = window.scrollY;

  /* ── Menu ─────────────────────────────────────────── */
  $$("[data-menu-toggle]").forEach((b) =>
    on(b, "click", () => {
      const open = html.classList.toggle("menu-open");
      b.setAttribute("aria-expanded", String(open));
    }),
  );
  $$("[data-menu] a").forEach((a) => on(a, "click", () => html.classList.remove("menu-open")));
  on(window, "keydown", (e: KeyboardEvent) => e.key === "Escape" && html.classList.remove("menu-open"));

  /* ── Active nav link ──────────────────────────────── */
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  $$<HTMLAnchorElement>("[data-nav-link]").forEach((a) => {
    const href = (a.getAttribute("href") || "").replace(/\/$/, "") || "/";
    const active = href === path || (href !== "/" && !href.includes("#") && path.startsWith(href));
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  /* ── Dark bands open up as they enter, round off as they leave ── */
  const bands = $$<HTMLElement>("[data-expand]");
  if (bands.length) {
    let bt = false;
    const setBands = () => {
      const vh = window.innerHeight;
      for (const el of bands) {
        const r = el.getBoundingClientRect();
        const enter = clamp((vh - r.top) / (vh * 0.55));
        const exit = clamp(r.bottom / (vh * 0.55));
        el.style.setProperty("--x", (reduce ? 1 : Math.min(enter, exit)).toFixed(3));
      }
      bt = false;
    };
    on(window, "scroll", () => {
      if (!bt) {
        bt = true;
        requestAnimationFrame(setBands);
      }
    });
    on(window, "resize", setBands);
    setBands();
  }

  /* ── Before / after slider: the range input drives --x ── */
  $$<HTMLElement>(".cmp").forEach((el) => {
    const r = el.querySelector<HTMLInputElement>(".cmp__range");
    if (!r) return;
    const set = () => el.style.setProperty("--x", r.value + "%");
    on(r, "input", set);
    set();
  });

  /* ── Pointer spotlight on cards ──────────────────── */
  if (fine && !reduce) {
    $$<HTMLElement>(".sv__card, .gc, .pj__img, .scard, .ph__panel, .work, .ph, .contact").forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ── Scroll-linked effects (single rAF loop) ─────── */
  const progress = $$("[data-progress]");
  const parallax = $$("[data-parallax]");
  const scrubs = $$("[data-scrub]").map((el) => ({ el, words: $$(".w", el), last: [] as number[] }));
  const stacks = $$("[data-stack-card]");
  const hscrolls = $$("[data-hscroll]").map((el) => ({
    el,
    track: el.querySelector<HTMLElement>("[data-hscroll-track]"),
  }));
  const marquees = $$("[data-marquee]").map((el, i) => {
    const m = {
      el,
      track: el.querySelector<HTMLElement>(".marquee__track"),
      x: 0,
      dir: parseFloat(el.dataset.dir || "-1"),
      flip: 1, // follows scroll direction
      speed: parseFloat(el.dataset.speed || "0.6"),
      base: parseFloat(getComputedStyle(el).rotate) || 0, // resting tilt in deg
      phase: i * 2.1,
      hover: 1, // eases toward 0.15 while hovered
      hovering: false,
      lean: 0,
    };
    on(el, "pointerenter", () => (m.hovering = true));
    on(el, "pointerleave", () => (m.hovering = false));
    return m;
  });
  const t0m = performance.now();

  let vel = 0;
  let prevY = window.scrollY;
  let raf = 0;
  let running = true;
  let hdrS = 0;

  const frame = () => {
    if (!running) return;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const y = window.scrollY;
    vel = lerp(vel, y - prevY, 0.12);
    prevY = y;

    // header
    if (header) {
      const scrolled = y > 40;
      header.classList.toggle("is-scrolled", scrolled);
      // navigation is sticky and always visible; the portfolio filter bar docks right below it
      header.classList.remove("is-hidden");
      document.documentElement.classList.toggle("nav-docked", scrolled);
      // scroll-linked shrink: 0 at the top, 1 after ~320px, eased toward the target so it glides instead of snapping
      hdrS += (Math.min(1, Math.max(0, y / 320)) - hdrS) * 0.08;
      header.style.setProperty("--s", hdrS.toFixed(4));
      document.documentElement.style.setProperty("--hdr", scrolled ? `${Math.round(header.offsetHeight + 10)}px` : "0px");
      lastY = y;
    }

    if (!reduce) {
      for (const el of progress) {
        const r = el.getBoundingClientRect();
        let p: number;
        if (el.dataset.progress === "pin") p = clamp(-r.top / Math.max(1, r.height - vh));
        else p = clamp((vh - r.top) / (vh + r.height));
        const prev = (el as any)._p;
        if (prev === undefined || Math.abs(prev - p) > 0.0005) {
          el.style.setProperty("--p", p.toFixed(4));
          (el as any)._p = p;
        }
      }

      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.parallax || "0.15");
        const off = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--py", `${off.toFixed(1)}px`);
      }

      for (const s of scrubs) {
        const r = s.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const p = clamp((vh * 0.85 - r.top) / (vh * 0.35 + r.height));
        const n = s.words.length;
        s.words.forEach((w, i) => {
          const o = clamp(p * n * 1.15 - i);
          const v = Math.round(o * 100) / 100;
          if (s.last[i] !== v) {
            w.style.setProperty("--o", String(v));
            s.last[i] = v;
          }
        });
      }

      for (let i = 0; i < stacks.length; i++) {
        const card = stacks[i];
        const next = stacks[i + 1];
        if (!next || next.parentElement !== card.parentElement) {
          card.style.setProperty("--s", "0");
          continue;
        }
        const top = parseFloat(getComputedStyle(card).top) || 0;
        const nr = next.getBoundingClientRect();
        const s = clamp(1 - (nr.top - top) / vh);
        card.style.setProperty("--s", s.toFixed(3));
      }

      for (const h of hscrolls) {
        if (!h.track) continue;
        if (vw < 900) {
          h.track.style.transform = "";
          continue;
        }
        const r = h.el.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - vh));
        const dist = h.track.scrollWidth - vw;
        h.track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
        h.el.style.setProperty("--p", p.toFixed(4));
      }

      const tm = (performance.now() - t0m) / 1000;
      for (const m of marquees) {
        if (!m.track) continue;
        const half = m.track.scrollWidth / 2;
        if (!half) continue;
        const r = m.el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        // direction follows the scroll, speed follows its energy, hover calms it down
        if (Math.abs(vel) > 1.5) m.flip = vel > 0 ? 1 : -1;
        m.hover = lerp(m.hover, m.hovering ? 0.12 : 1, 0.08);
        const energy = Math.min(Math.abs(vel) * 0.3, 16);
        m.x += m.dir * m.flip * (m.speed + energy) * m.hover;
        if (m.x <= -half) m.x += half;
        if (m.x > 0) m.x -= half;
        // breathe + sway, lean into the scroll
        m.lean = lerp(m.lean, clamp(vel * 0.08, -3.5, 3.5) * (m.dir > 0 ? 1 : -1), 0.1);
        const sway = Math.sin(tm * 0.9 + m.phase) * 0.7;
        const bob = Math.sin(tm * 1.3 + m.phase) * 5;
        const skew = clamp(-vel * 0.35, -10, 10) * m.dir * m.flip;
        m.el.style.rotate = `${(m.base + sway + m.lean).toFixed(3)}deg`;
        m.el.style.translate = `0 ${bob.toFixed(2)}px`;
        m.el.style.setProperty("--sr", `${(m.x * 0.6).toFixed(1)}deg`);
        m.track.style.transform = `translate3d(${m.x.toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      }
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  cleanups.push(() => {
    running = false;
    cancelAnimationFrame(raf);
  });

  /* ── Custom cursor ───────────────────────────────── */
  const cursor = document.querySelector<HTMLElement>("[data-cursor-el]");
  if (cursor && fine && !reduce) {
    const label = cursor.querySelector<HTMLElement>("span");
    let cx = -100, cy = -100, tx = -100, ty = -100, craf = 0;
    const loop = () => {
      cx = lerp(cx, tx, 0.2);
      cy = lerp(cy, ty, 0.2);
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      craf = requestAnimationFrame(loop);
    };
    craf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(craf));
    on(window, "pointermove", (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add("is-visible");
    });
    on(document, "pointerleave", () => cursor.classList.remove("is-visible"));
    on(document, "pointerover", (e: PointerEvent) => {
      const t = e.target as Element;
      const c = t.closest?.("[data-cursor]") as HTMLElement | null;
      if (c) {
        if (label) label.textContent = c.dataset.cursor || "";
        cursor.classList.add("is-label");
        cursor.classList.remove("is-link", "is-spot");
      } else {
        cursor.classList.remove("is-label");
        const link = !!t.closest?.("a,button");
        cursor.classList.toggle("is-link", link);
        cursor.classList.toggle("is-spot", !link && !!t.closest?.(".sv__card, .gc, .pj__img, .scard, .ph__panel, .work, .ph, .contact"));
        cursor.classList.toggle("is-dark", !!t.closest?.(".work, .ph, .contact, .scard"));
      }
    });
  }

  /* ── Magnetic buttons ────────────────────────────── */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || "0.35");
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      on(el, "pointerleave", () => (el.style.transform = ""));
    });

    $$("[data-tilt]").forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      });
      on(el, "pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ── Archive: filters, view toggle, hover preview ── */
  const archive = document.querySelector<HTMLElement>("[data-archive]");
  if (archive) {
    const btns = $$("[data-filter]", archive);
    const items = $$("[data-cat]", archive);
    const countEl = archive.querySelector("[data-visible-count]");
    const apply = (cat: string) => {
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === cat)));
      let visible = 0;
      const seen = new Set<string>();
      items.forEach((it) => {
        const show = cat === "All" || it.dataset.cat === cat;
        it.classList.toggle("is-hidden", !show);
        if (show && it.dataset.slug && !seen.has(it.dataset.slug)) {
          seen.add(it.dataset.slug);
          visible++;
        }
        if (show) {
          it.classList.remove("is-in");
          requestAnimationFrame(() => requestAnimationFrame(() => it.classList.add("is-in")));
        }
      });
      if (countEl) countEl.textContent = String(visible).padStart(2, "0");
    };
    /* filter bar docks to the top in step with the scroll (linear, 0 → 1 over 140px) */
    const bar = archive.querySelector<HTMLElement>("[data-bar]");
    const sentinel = archive.querySelector<HTMLElement>("[data-sentinel]");
    if (bar && sentinel) {
      let raf = 0;
      const upd = () => {
        raf = 0;
        const top = parseFloat(getComputedStyle(bar).top) || 0;
        const d = sentinel.getBoundingClientRect().top - (top + parseFloat(getComputedStyle(bar).marginTop || "0"));
        const pv = clamp(1 - d / 140);
        bar.style.setProperty("--p", pv.toFixed(3));
        /* dock only once the bar is truly stuck to the top (d <= 0), never while it is still travelling */
        bar.classList.toggle("is-docked", bar.getBoundingClientRect().top <= 0.5);
      };
      const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
      on(window, "scroll", req);
      on(window, "resize", req);
      upd();
    }
    btns.forEach((b) => on(b, "click", () => apply(b.dataset.filter || "All")));

    $$("[data-view]", archive).forEach((b) =>
      on(b, "click", () => {
        archive.dataset.mode = b.dataset.view;
        $$("[data-view]", archive).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        try {
          localStorage.setItem("archive-view", b.dataset.view || "grid");
        } catch {}
      }),
    );
    try {
      const saved = localStorage.getItem("archive-view");
      if (saved) (archive.querySelector(`[data-view="${saved}"]`) as HTMLElement | null)?.click();
    } catch {}

    const preview = document.querySelector<HTMLElement>("[data-preview]");
    const pimg = preview?.querySelector("img");
    if (preview && pimg && fine) {
      let px = 0, py = 0, tx = 0, ty = 0, praf = 0;
      const loop = () => {
        px = lerp(px, tx, 0.14);
        py = lerp(py, ty, 0.14);
        preview.style.transform = `translate3d(${px}px,${py}px,0) rotate(${clamp((tx - px) * 0.05, -8, 8)}deg)`;
        praf = requestAnimationFrame(loop);
      };
      praf = requestAnimationFrame(loop);
      cleanups.push(() => cancelAnimationFrame(praf));
      $$("[data-preview-src]", archive).forEach((row) => {
        on(row, "pointerenter", () => {
          pimg.src = row.dataset.previewSrc || "";
          preview.classList.add("is-visible");
        });
        on(row, "pointerleave", () => preview.classList.remove("is-visible"));
        on(row, "pointermove", (e: PointerEvent) => {
          tx = e.clientX;
          ty = e.clientY;
        });
      });
    }
  }

  /* ── Footer composer: topics → pre-filled email ───── */
  $$("[data-composer]").forEach((box) => {
    const send = box.querySelector<HTMLAnchorElement>("[data-compose-send]");
    const label = box.querySelector<HTMLElement>("[data-compose-label]");
    const hint = box.querySelector<HTMLElement>(".fx__hint");
    const email = box.dataset.email || "";
    const chips = $$<HTMLButtonElement>("[data-topic]", box);
    const update = () => {
      const picked = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.topic || "");
      const subject = picked.length ? `Enquiry: ${picked.join(", ")}` : "Hello Usama — new enquiry";
      const body = picked.length
        ? `Hi Usama,\n\nI'd love your help with: ${picked.join(", ")}.\n\nA bit about the project:\n\n`
        : "Hi Usama,\n\n";
      if (send) send.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (label) label.textContent = picked.length ? `Email me about ${picked.length === 1 ? "this" : "these"}` : "Write the email";
      if (hint) hint.textContent = picked.length ? "Step 2 of 2" : "Step 1 of 2";
      box.classList.toggle("is-ready", picked.length > 0);
    };
    chips.forEach((c) =>
      on(c, "click", () => {
        c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
        update();
      }),
    );
    update();
  });

  /* ── Hero: gentle cursor parallax (portrait, glow, masked lettering stay in sync) ── */
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero && fine && !reduce) {
    let tx = 0, ty = 0, cx = 0, cy = 0, hraf = 0;
    // spotlight centre in hero pixels (starts beside the face), and its intensity
    let spx = hero.clientWidth * 0.5, spy = hero.clientHeight * 0.45, sx = spx, sy = spy, on_ = 0, lit = 0;
    const tick = () => {
      cx = lerp(cx, tx, 0.06);
      cy = lerp(cy, ty, 0.06);
      sx = lerp(sx, spx, 0.12);
      sy = lerp(sy, spy, 0.12);
      lit = lerp(lit, on_, 0.08);
      hero.style.setProperty("--mx", cx.toFixed(4));
      hero.style.setProperty("--my", cy.toFixed(4));
      hero.style.setProperty("--px", sx.toFixed(1) + "px");
      hero.style.setProperty("--py", sy.toFixed(1) + "px");
      hero.style.setProperty("--lit", lit.toFixed(3));
      hraf = requestAnimationFrame(tick);
    };
    hraf = requestAnimationFrame(tick);
    cleanups.push(() => cancelAnimationFrame(hraf));
    on(window, "pointermove", (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      const hr = hero.getBoundingClientRect();
      spx = e.clientX - hr.left;
      spy = e.clientY - hr.top;
      // the light only follows while the pointer is inside the hero
      on_ = e.clientY >= hr.top && e.clientY <= hr.bottom ? 1 : 0;
    });
    on(hero, "pointerleave", () => (on_ = 0));
  }

  /* ── Services: preview image follows the cursor along the row ── */
  $$(".sv__row").forEach((row) =>
    on(row, "pointermove", (e: PointerEvent) => {
      const r = row.getBoundingClientRect();
      row.style.setProperty("--px", `${(e.clientX - r.left).toFixed(0)}px`);
    }),
  );


  /* ── Concierge: centred "ask me anything" chat (scripted, no backend) ── */
  const chat = document.querySelector<HTMLElement>("[data-chat]");
  if (chat) {
    const email = chat.dataset.email || "";
    const fab = chat.querySelector<HTMLButtonElement>("[data-chat-fab]")!;
    const panel = chat.querySelector<HTMLElement>("[data-chat-panel]")!;
    const log = chat.querySelector<HTMLElement>("[data-chat-log]")!;
    const chips = chat.querySelector<HTMLElement>("[data-chat-chips]")!;
    const nudge = chat.querySelector<HTMLElement>("[data-chat-nudge]")!;
    const nudgeText = chat.querySelector<HTMLElement>("[data-chat-nudge-text]")!;
    const statusEl = chat.querySelector<HTMLElement>("[data-chat-status]")!;
    const dots = $$("[data-chat-dot]", chat);
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reduce ? Math.min(ms, 120) : ms));
    const timers: number[] = [];
    let opened = false, started = false, run = 0, nudges = 0, dismissed = false;
    try { dismissed = sessionStorage.getItem("chat-dismissed") === "1"; } catch {}

    const presence = () => {
      let h = 12, time = "";
      try {
        time = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit", hour12: false }).format(new Date());
        h = parseInt(time.split(":")[0], 10);
      } catch {}
      const online = h >= 9 && h < 24;
      statusEl.textContent = online ? `Online · Lahore ${time}` : `Away · replies in the morning`;
      dots.forEach((d) => d.classList.toggle("is-away", !online));
    };
    presence();
    const pi = window.setInterval(presence, 30000);
    cleanups.push(() => clearInterval(pi));

    const greet = () => {
      const h = new Date().getHours();
      return h < 5 ? "Burning the midnight oil" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    };
    const hrefTo = (sel: string, fallback = "#") => document.querySelector<HTMLAnchorElement>(sel)?.getAttribute("href") || fallback;
    const work = () => hrefTo('.header a[href*="work"]');
    const mail = (subject: string, body = "Hi Usama,\n\n") => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const scroll = () => log.scrollTo({ top: log.scrollHeight, behavior: reduce ? "auto" : "smooth" });

    type Act = { label: string; href: string; primary?: boolean };
    const say = async (text: string, opts: { me?: boolean; actions?: Act[] } = {}) => {
      const my = run;
      if (!opts.me) {
        const typing = document.createElement("div");
        typing.className = "chat__msg chat__msg--them is-typing";
        typing.innerHTML = '<span class="chat__typing"><i></i><i></i><i></i></span>';
        log.appendChild(typing);
        scroll();
        await wait(Math.min(1400, 380 + text.length * 14));
        typing.remove();
        if (my !== run) return;
      }
      const msg = document.createElement("div");
      msg.className = "chat__msg " + (opts.me ? "chat__msg--me" : "chat__msg--them");
      msg.textContent = text;
      log.appendChild(msg);
      requestAnimationFrame(() => msg.classList.add("is-in"));
      if (opts.actions?.length) {
        const row = document.createElement("div");
        row.className = "chat__actions";
        opts.actions.forEach((a, i) => {
          const el = document.createElement("a");
          el.className = "chat__chip" + (a.primary ? " is-primary" : "");
          el.style.setProperty("--i", String(i));
          el.href = a.href;
          el.textContent = a.label;
          row.appendChild(el);
        });
        log.appendChild(row);
      }
      scroll();
    };

    /* what people ask, and the honest, short answer to each */
    type Intent = { re: RegExp; reply: () => [string, Act[]?] };
    const intents: Intent[] = [
      { re: /\b(hi|hello|hey|salam|assalam)\b/, reply: () => [`${greet()}. Ask me anything about my work or how I run projects.`] },
      { re: /\b(book|call|meet|meeting|schedule|talk|chat)\b/, reply: () => ["Happy to talk. The quickest way is a short email with your goal and a rough timeline, and I will suggest a time.", [{ label: "Write the email", href: mail("Let's talk", "Hi Usama,\n\nI'd like to book a call about:\n\nWhen works for me:\n"), primary: true }]] },
      { re: /\b(price|prices|pricing|cost|costs|rate|rates|budget|quote|charge|fee|fees|how much)\b/, reply: () => ["I quote each project after a short chat, not from a price list. Send me the goal, the platform and your deadline, and I will reply with a clear range.", [{ label: "Ask for a quote", href: mail("Quote request", "Hi Usama,\n\nProject:\nPlatform:\nDeadline:\nBudget range:\n"), primary: true }]] },
      { re: /how (fast|long|soon)|\b(timeline|deadline|available|availability|turnaround|weeks|start)\b/, reply: () => ["Most projects take 8 to 14 weeks from discovery to handoff. Share your deadline and I will tell you straight away if it fits.", [{ label: "Share my deadline", href: mail("Timeline check", "Hi Usama,\n\nMy deadline:\nWhat I need:\n"), primary: true }, { label: "See the process", href: "#process" }]] },
      { re: /\b(ux|audit|research|usability|interviews?)\b/, reply: () => ["UX research is part of most projects: interviews, usability tests and audits that replace guesswork with evidence.", [{ label: "Full portfolio", href: work(), primary: true }]] },
      { re: /\b(mobile|apps?|ios|android)\b/, reply: () => ["My recent work is mostly web apps and responsive websites, and I design them to work on a phone first. Nurse Bridge (healthcare staffing) and Career Trail (learning) are close examples.", [{ label: "See Nurse Bridge", href: hrefTo('a[href*="nurse-bridge"]', work()) }, { label: "See Career Trail", href: hrefTo('a[href*="career-trail"]', work()) }]] },
      { re: /\b(website|websites|landing|redesign|revamp)\b/, reply: () => ["Websites and redesigns are part of what I do: clearer structure first, then the visual refresh. Send me the link and what is not working, and I will tell you where I would start.", [{ label: "Send my site", href: mail("Website or redesign", "Hi Usama,\n\nMy site:\nWhat is not working:\n"), primary: true }]] },
      { re: /\b(dashboards?|saas|platform|data|analytics)\b/, reply: () => ["Dashboards and web platforms are a big part of my work: security, fintech, health, real estate and more. Trustguid and Deviant.io show data-heavy dashboards best.", [{ label: "See TrustGuid", href: hrefTo('a[href*="trustguid"]', work()) }, { label: "See Deviant.io", href: hrefTo('a[href*="deviant-io"]', work()) }]] },
      { re: /\b(design systems?|tokens|components|library)\b/, reply: () => ["Every project here is built on a consistent set of components, so screens stay coherent as a product grows. Botics, a robotics marketplace, is a good example.", [{ label: "See Botics", href: hrefTo('a[href*="botics"]', work()) }]] },
      { re: /\b(work|portfolio|projects?|examples?|show|case stud\w*)\b/, reply: () => ["Here is the full portfolio. Each case study is short: the problem, the solution, the result and the UI.", [{ label: "Open the portfolio", href: work(), primary: true }]] },
      { re: /\b(hire|hiring|job|full.?time|role|position|employ\w*|join)\b/, reply: () => ["I am open to the right full-time role as well as freelance work. A short intro and a link to the role is perfect.", [{ label: "Email me the role", href: mail("Full-time role", "Hi Usama,\n\nWe're hiring for:\n"), primary: true }]] },
      { re: /where|location|based|lahore|pakistan|time ?zone|remote/, reply: () => ["I am based in Lahore and work remotely with founders and product teams anywhere. I can overlap with most time zones."] },
      { re: /contact|email|reach|whatsapp|linkedin/, reply: () => ["Email is best, and I usually reply within 24 hours.", [{ label: "Email Usama", href: mail("Hello Usama", "Hi Usama,\n\n"), primary: true }]] },
    ];
    const answer = (q: string) => {
      const s = q.toLowerCase();
      const hit = intents.find((i) => i.re.test(s));
      if (hit) return hit.reply();
      return ["That one needs a proper answer. Send it over and I will reply by email.", [{ label: "Send my question", href: mail("A question", `Hi Usama,\n\n${q}\n`), primary: true }]] as [string, Act[]];
    };

    const ask = async (text: string) => {
      const q = text.trim();
      if (!q) return;
      const my = ++run;
      await say(q, { me: true });
      if (my !== run) return;
      const [reply, actions] = answer(q);
      await say(reply, { actions });
    };

    ["Book a call", "Pricing", "UX audit", "Mobile apps", "How fast can you start?", "See your work"].forEach((label) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chat__chip";
      b.textContent = label;
      b.addEventListener("click", () => ask(label));
      chips.appendChild(b);
    });

    /* the launcher stays out of the way until the visitor has scrolled a little */
    const reveal = () => chat.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.55);
    on(window, "scroll", reveal, { passive: true });
    reveal();

    const showNudge = async (text: string) => {
      if (opened || dismissed || nudges >= 3 || !nudge.hidden || !chat.classList.contains("is-shown")) return;
      nudges++;
      nudge.hidden = false;
      nudge.classList.remove("is-text");
      nudgeText.textContent = "";
      requestAnimationFrame(() => nudge.classList.add("is-in"));
      await wait(1100);
      if (opened) return;
      nudgeText.textContent = text;
      nudge.classList.add("is-text");
      timers.push(window.setTimeout(hideNudge, 9000));
    };
    const hideNudge = () => { nudge.classList.remove("is-in", "is-text"); window.setTimeout(() => { nudge.hidden = true; }, 350); };

    const open = async () => {
      opened = true;
      hideNudge();
      panel.hidden = false;
      chat.classList.add("is-open");
      requestAnimationFrame(() => panel.classList.add("is-open"));
      fab.setAttribute("aria-expanded", "true");
      if (!started) {
        started = true;
        const my = ++run;
        await say(`${greet()}. I am Usama, a senior UI/UX designer.`);
        if (my !== run) return;
        await say("Ask me anything about my work or how I run projects, or pick a topic below.");
      }
    };
    const close = () => {
      opened = false;
      panel.classList.remove("is-open");
      chat.classList.remove("is-open");
      fab.setAttribute("aria-expanded", "false");
      window.setTimeout(() => { if (!opened) panel.hidden = true; }, 350);
    };
    on(fab, "click", open);
    on(chat.querySelector("[data-chat-close]")!, "click", close);
    on(chat.querySelector("[data-chat-dismiss]")!, "click", () => {
      dismissed = true;
      try { sessionStorage.setItem("chat-dismissed", "1"); } catch {}
      hideNudge();
    });
    on(nudge, "click", (e: Event) => { if (!(e.target as HTMLElement).closest("[data-chat-dismiss]")) open(); });
    on(document, "keydown", (e: KeyboardEvent) => { if (e.key === "Escape" && opened) close(); });

    /* section-aware lines, like someone watching over your shoulder */
    const lines: [string, string][] = [
      ["#work", "That is a selection of my favourite builds. Ask me about any of them."],
      [".sv", "Not sure which service fits? I can point you in the right direction."],
      [".ph", "Curious how a project actually runs? I can walk you through it."],
    ];
    if ("IntersectionObserver" in window) {
      const seen = new Set<string>();
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const key = (e.target as HTMLElement).dataset.chatKey || "";
        if (seen.has(key)) return;
        seen.add(key);
        const line = lines.find((l) => l[0] === key)?.[1];
        if (line) showNudge(line);
      }), { threshold: 0.15 });
      lines.forEach(([sel]) => {
        const el = document.querySelector<HTMLElement>(sel);
        if (el) { el.dataset.chatKey = sel; io.observe(el); }
      });
      cleanups.push(() => io.disconnect());
    }
    if (document.querySelector("[data-hero]") && !navigator.webdriver) {
      timers.push(window.setTimeout(() => showNudge(`${greet()}. Anything I can help you find?`), 7000));
    }
    cleanups.push(() => timers.forEach((x) => clearTimeout(x)));
  }

  /* ── Small utilities ─────────────────────────────── */
  $$("[data-copy]").forEach((b) =>
    on(b, "click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy || "");
      } catch {}
      b.classList.add("is-copied");
      setTimeout(() => b.classList.remove("is-copied"), 1600);
    }),
  );

  const clocks = $$("[data-clock]");
  const renderClock = () =>
    clocks.forEach((c) => {
      try {
        c.textContent = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: c.dataset.clock || undefined,
        }).format(new Date());
      } catch {
        c.textContent = "";
      }
    });
  /* morning / afternoon / evening / night in the owner's time zone, so visitors know if it is working hours there */
  const dayparts = $$("[data-daypart]");
  const svg = (d: string) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS: Record<string, string> = {
    Morning: svg('<path d="M6 17a6 6 0 0 1 12 0z" stroke="none"/><path d="M3 20h18M12 6v2.5M4.8 10.3l1.7 1.5M19.2 10.3l-1.7 1.5" fill="none"/>'),
    Afternoon: svg('<circle cx="12" cy="12" r="4.5" stroke="none"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" fill="none"/>'),
    Evening: svg('<path d="M6 17a6 6 0 0 1 12 0z" stroke="none"/><path d="M3 20h18" fill="none"/><path d="M9.2 6.5h5.6L12 9.8z" stroke="none"/>'),
    Night: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" stroke="none"/>'),
  };
  const renderDaypart = () =>
    dayparts.forEach((c) => {
      try {
        const h = parseInt(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: c.dataset.daypart || undefined }).format(new Date()), 10) % 24;
        const [label, state] = h >= 5 && h < 12 ? ["Morning", "day"] : h >= 12 && h < 17 ? ["Afternoon", "day"] : h >= 17 && h < 21 ? ["Evening", "dusk"] : ["Night", "night"];
        c.innerHTML = `${ICONS[label]}<span>${label}</span>`;
        c.dataset.state = state;
        c.dataset.part = label.toLowerCase();
      } catch {
        c.textContent = "";
      }
    });
  const analogs = $$("[data-analog]");
  const renderAnalog = () =>
    analogs.forEach((c) => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          hour: "numeric",
          minute: "numeric",
          hour12: false,
          timeZone: c.dataset.analog || undefined,
        }).formatToParts(new Date());
        const h = Number(parts.find((x) => x.type === "hour")?.value ?? 0);
        const m = Number(parts.find((x) => x.type === "minute")?.value ?? 0);
        c.style.setProperty("--hr", `${(h % 12) * 30 + m * 0.5}deg`);
        c.style.setProperty("--mn", `${m * 6}deg`);
      } catch {}
    });
  renderClock();
  renderDaypart();
  renderAnalog();
  const analogTimer = window.setInterval(renderAnalog, 15000);
  cleanups.push(() => clearInterval(analogTimer));
  const clockTimer = window.setInterval(() => { renderClock(); renderDaypart(); }, 15000);
  cleanups.push(() => clearInterval(clockTimer));


  /* ── Process: tabs ── */
  $$("[data-tabs]").forEach((root) => {
    const tabs = $$("[data-tab]", root) as HTMLElement[];
    const panels = $$("[data-panel]", root) as HTMLElement[];
    const select = (n: number, focus = false) => {
      tabs.forEach((t, i) => {
        t.setAttribute("aria-selected", String(i === n));
        t.tabIndex = i === n ? 0 : -1;
      });
      panels.forEach((p, i) => {
        p.hidden = i !== n;
        p.classList.toggle("is-active", i === n);
      });
      if (focus) tabs[n].focus();
    };
    // gentle autoplay while the section is on screen; any interaction takes over for good
    let current = 0;
    const origSelect = select;
    const pick = (n: number, focus = false) => {
      current = n;
      origSelect(n, focus);
    };
    if (!reduce && "IntersectionObserver" in window) {
      const auto = new IntersectionObserver(
        ([en]) => root.classList.toggle("is-auto", !!en?.isIntersecting && !root.dataset.touched),
        { threshold: 0.45 },
      );
      auto.observe(root);
      cleanups.push(() => auto.disconnect());
      const stop = () => {
        root.dataset.touched = "1";
        root.classList.remove("is-auto");
      };
      on(root, "pointerdown", stop);
      on(root, "keydown", stop);
      tabs.forEach((t) =>
        on(t, "animationend", (e: Event) => {
          if ((e as AnimationEvent).animationName === "ph-fill" && root.classList.contains("is-auto")) pick((current + 1) % tabs.length);
        }),
      );
    }
    tabs.forEach((t, i) => {
      on(t, "click", () => pick(i));
      on(t, "keydown", (e: Event) => {
        const k = (e as KeyboardEvent).key;
        if (k === "ArrowDown" || k === "ArrowRight") { e.preventDefault(); pick((i + 1) % tabs.length, true); }
        if (k === "ArrowUp" || k === "ArrowLeft") { e.preventDefault(); pick((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  });

  $$("[data-top]").forEach((b) =>
    on(b, "click", (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }),
  );

  return () => cleanups.forEach((c) => c());
}
