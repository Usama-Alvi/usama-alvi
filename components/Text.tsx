import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Splits a string into word spans for staggered reveals (data-reveal="words"). */
export function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i, arr) => (
        <Fragment key={i}>
          <span className={`word ${className ?? ""}`}>
            <span style={{ "--i": i + start } as CSSProperties}>{w}</span>
          </span>
          {i < arr.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

/** Splits a string into character spans (for the giant display words). */
export function Chars({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span className="char" key={i} style={{ "--i": i + start } as CSSProperties} aria-hidden>
          {c === " " ? " " : c}
        </span>
      ))}
    </>
  );
}

export function Arrow({ dir = "ne" }: { dir?: "ne" | "e" | "s" | "w" | "n" }) {
  const rot = { ne: 0, e: 45, s: 135, w: 225, n: -45 }[dir];
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Spark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** Section index chip, e.g. {01} Selected work — no dashes, no lines. */
export function Tag({ n, children, tone }: { n?: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span className={`tag ${tone === "dark" ? "tag--dark" : ""}`} data-reveal="fade">
      {children}
    </span>
  );
}
