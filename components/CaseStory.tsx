import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import Blocks from "@/components/Blocks";
import CaseDock from "@/components/CaseDock";
import Media from "@/components/Media";
import ProjectCard from "@/components/ProjectCard";
import { Arrow, Chars, Tag, Words } from "@/components/Text";
import type { Project } from "@/lib/projects";
import { buildStory } from "@/lib/story";

/** Work-first case study layout in the site's own theme. */
export default function CaseStory({ p, more, timeline }: { p: Project; more: Project[]; timeline: React.ReactNode }) {
  const story = buildStory(p);
  const meta = [
    ["Timeline", p.timeline],
    ["Platform", p.platform],
    ["Category", p.category],
  ].filter(([, v]) => v) as [string, string][];
  const hasOverview = !!p.intro || !!p.results?.length;
  const ticks = [
    { id: "top", label: "Overview" },
    ...story.map((s) => ({ id: s.id, label: s.label })),
    ...(p.phases ? [{ id: "delivered", label: "What I delivered" }] : []),
  ];
  // cover proportions: projects default to 4:3, a project can set its own with "coverRatio"
  const ratio = p.coverRatio ?? 4 / 3;
  let n = 0;

  return (
    <article className="case cs">
      <section id="top" className="case__hero wrap">
        <div className="case__top">
          <Link href="/work" className="back" data-magnetic="0.3">
            <Arrow dir="w" /> All work
          </Link>
          <span className="chip chip--mono" data-reveal="fade">{p.category}</span>
        </div>
        <h1 className="case__title" data-reveal="chars">
          <span className="sr-only">{p.title}</span>
          {/* each word stays whole; long titles wrap between words */}
          {p.title.split(" ").map((word, i, all) => (
            <Fragment key={i}>
              <span className="case__word">
                <Chars text={word} start={all.slice(0, i).join(" ").length + (i ? 1 : 0)} />
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="case__summary" data-reveal="words">
          <Words text={p.summary} />
        </p>
        <dl className="case__meta">
          {meta.map(([k, v], i) => (
            <div key={k} data-reveal="up" style={{ "--d": 0.3 + i * 0.07 } as CSSProperties}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="case__cover">
        <div className="case__frame" style={{ "--ar": ratio } as CSSProperties}>
          <Media quality={92} src={p.banner ?? p.cover} alt={p.title} priority />
        </div>
      </section>

      {hasOverview && (
        <section className="cs__ov wrap">
          <div className="cs__ovhead" data-reveal="up">
            <Tag n="00">Overview</Tag>
            {p.intro && <p className="cs__lead">{p.intro}</p>}
          </div>
          {p.results && p.results.length > 0 && (
            <ul className="cs__metrics">
              {p.results.map((r, i) => (
                <li key={r.label} data-reveal="up" style={{ "--d": i * 0.08 } as CSSProperties}>
                  <b>{r.value}</b>
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {story.map((s) => {
        const hasRow = !!(s.body || s.chips);
        if (hasRow) n += 1;
        return (
          <section id={s.id} key={s.id} className="cs__sec">
            {hasRow && (
              <div className="cs__row wrap" data-reveal="up">
                <Tag n={String(n).padStart(2, "0")}>{s.label}</Tag>
                <div className="cs__body">
                  {s.body?.map((t, k) => (
                    <p key={k} className={k === 0 ? "cs__big" : ""}>
                      {t}
                    </p>
                  ))}
                  {s.chips && (
                    <ul className="cs__chips">
                      {s.chips.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
            {s.media && s.media.length > 0 && <Blocks blocks={s.media} start={n + 1} />}
          </section>
        );
      })}

      {p.phases && (
        <section id="delivered" className="tl wrap">
          <div className="tl__head">
            <Tag n={String(n + 1).padStart(2, "0")}>What I delivered</Tag>
            <h2 className="blk__title" data-reveal="words">
              <Words text={`In ${p.timeline ?? "a few weeks"}, end to end`} />
            </h2>
          </div>
          {timeline}
        </section>
      )}

      {more.length > 0 && (
        <section className="more wrap">
          <div className="more__head">
            <h2 className="blk__title" data-reveal="words">
              <Words text="More work" />
            </h2>
            <Link href="/work" className="btn btn--ghost" data-magnetic="0.3">
              All projects{" "}
              <span className="btn__ico">
                <Arrow />
              </span>
            </Link>
          </div>
          <ul className="more__grid">
            {more.map((m, i) => (
              <li key={m.slug}>
                <ProjectCard p={m} index={i} sizes="(max-width: 760px) 100vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <CaseDock items={ticks} />
    </article>
  );
}
