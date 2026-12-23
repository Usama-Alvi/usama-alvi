import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Blocks from "@/components/Blocks";
import CaseStory from "@/components/CaseStory";
import Media from "@/components/Media";
import ProjectCard from "@/components/ProjectCard";
import { Arrow, Chars, Tag, Words } from "@/components/Text";
import JsonLd from "@/components/JsonLd";
import { caseGraph, og } from "@/lib/seo";
import { getProject, getProjects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title}: ${p.category} UI/UX case study`;
  const url = `/work/${p.slug}`;
  const images = [{ url: p.banner ?? p.cover, alt: p.title }];
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { ...og, type: "article", url, title, description: p.summary, images },
    twitter: { card: "summary_large_image", title, description: p.summary, images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  // up to three other projects, starting with the one after this
  const all = getProjects();
  const at = all.findIndex((x) => x.slug === p.slug);
  const more = all.length > 1 ? Array.from({ length: Math.min(3, all.length - 1) }, (_, k) => all[(at + 1 + k) % all.length]) : [];

  const meta = [
    ["Timeline", p.timeline],
    ["Platform", p.platform],
    ["Category", p.category],
  ].filter(([, v]) => v) as [string, string][];

  if (p.layout !== "classic") {
    return (
      <>
        <JsonLd data={caseGraph(p)} />
        <CaseStory p={p} more={more} timeline={p.phases ? <TimelineRows phases={p.phases} delivered={p.delivered} /> : null} />
      </>
    );
  }

  return (
    <article className="case">
      <JsonLd data={caseGraph(p)} />
      <section className="case__hero wrap">
        <div className="case__top">
          <Link href="/work" className="back" data-magnetic="0.3">
            <Arrow dir="w" /> All work
          </Link>
          <span className="chip chip--mono" data-reveal="fade">{p.category}</span>
        </div>
        <h1 className="case__title" data-reveal="chars" aria-label={p.title}>
          <Chars text={p.title} />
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

      <section className="case__cover" data-progress>
        <div className="case__frame">
          <Media src={p.cover} alt={p.title} priority parallax={0.08} />
        </div>
      </section>

      {p.problem && p.solution && (
        <section className="bf wrap">
          <div className="bf__row" data-reveal="up">
            <Tag n="01">The problem</Tag>
            <div className="bf__body">
              <p className="bf__txt">{p.problem}</p>
            </div>
          </div>
          <div className="bf__row" data-reveal="up">
            <Tag n="02">The solution</Tag>
            <div className="bf__body">
              <p className="bf__txt">{p.solution}</p>
              {p.services && (
                <ul className="bf__chips">
                  {p.services.map((sv) => (
                    <li key={sv}>{sv}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {p.results && (
            <div className="bf__row bf__row--result" data-reveal="up">
              <Tag n="03">The result</Tag>
              <ul className="bf__stats">
                {p.results.map((r) => (
                  <li key={r.label}>
                    <b>{r.value}</b>
                    <span>{r.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {p.blocks && <Blocks blocks={p.blocks} />}

      {p.phases && (
        <section className="tl wrap">
          <div className="tl__head">
            <Tag n="04">What I delivered</Tag>
            <h2 className="blk__title" data-reveal="words">
              <Words text={`In ${p.timeline ?? "a few weeks"}, end to end`} />
            </h2>
          </div>
          <TimelineRows phases={p.phases} delivered={p.delivered} />
        </section>
      )}

      {more.length > 0 && (
        <section className="more wrap">
          <div className="more__head">
            <h2 className="blk__title" data-reveal="words">
              <Words text="More work" />
            </h2>
            <Link href="/work" className="btn btn--ghost" data-magnetic="0.3">
              All projects <span className="btn__ico"><Arrow /></span>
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
    </article>
  );
}

/** Phase rows: when it happened (a bar on the project's timeline) and what came out of it. */
function TimelineRows({ phases, delivered }: { phases: { name: string; weeks: number; delivers?: string[] }[]; delivered?: string[] }) {
  const total = phases.reduce((n, ph) => n + ph.weeks, 0) || 1;
  let at = 0;
  return (
    <ol className="tl__rows" style={{ "--total": total } as CSSProperties}>
      {phases.map((ph, i) => {
        const start = at;
        at += ph.weeks;
        const list = ph.delivers ?? (delivered ? delivered.filter((_, k) => k % phases.length === i) : []);
        const label = ph.weeks > 1 ? `Weeks ${start + 1}–${at}` : `Week ${at}`;
        return (
          <li key={ph.name} data-reveal="up" style={{ "--s": start, "--w": ph.weeks, "--d": i * 0.07 } as CSSProperties}>
            <span className="tl__wk">{label}</span>
            <b className="tl__name">{ph.name}</b>
            <p className="tl__out">{list.join("  ·  ")}</p>
            <span className="tl__wks" role="img" aria-label={`${label} of ${total}`}>
              {Array.from({ length: total }, (_, k) => (
                <i key={k} className={k >= start && k < at ? "on" : ""} />
              ))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
