import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectCard from "@/components/ProjectCard";
import { Arrow } from "@/components/Text";
import SectionHead from "@/components/SectionHead";
import JsonLd from "@/components/JsonLd";
import { og, ogImage, workGraph } from "@/lib/seo";
import { getCategories, getProjects, pad } from "@/lib/projects";

const title = "Portfolio";
const description = "UI/UX design case studies: mobile apps, dashboards, SaaS products and online stores, each with real screens.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { ...og, url: "/work", title, description, images: [ogImage] },
};

export default function WorkArchive() {
  const projects = getProjects();
  const cats = getCategories();
  return (
    <div className="archive" data-archive data-mode="grid">
      <JsonLd data={workGraph(projects)} />
      <section className="archive__hero wrap">
        <SectionHead
          as="h1"
          tag="Portfolio"
          title="Product work,"
          accent="start to finish"
          intro={
            <>
              <span className="archive__count">
                <b data-visible-count>{pad(projects.length)}</b> case studies
              </span>
            </>
          }
        />
      </section>

      <div className="archive__sentinel" data-sentinel aria-hidden />
      <div className="archive__bar wrap" data-bar>
        <div className="filters" role="toolbar" aria-label="Filter portfolio">
          <button data-filter="All" aria-pressed="true">
            All <sup>{projects.length}</sup>
          </button>
          {cats.map((c) => (
            <button key={c.name} data-filter={c.name} aria-pressed="false">
              {c.name} <sup>{c.count}</sup>
            </button>
          ))}
        </div>
        <div className="views" role="group" aria-label="View">
          <button data-view="grid" aria-pressed="true" aria-label="Grid view">
            <svg viewBox="0 0 16 16" width="14" height="14"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" fill="currentColor" /></svg>
            Grid
          </button>
          <button data-view="list" aria-pressed="false" aria-label="List view">
            <svg viewBox="0 0 16 16" width="14" height="14"><path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" fill="currentColor" /></svg>
            List
          </button>
        </div>
      </div>

      <div className="archive__grid wrap">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <ol className="archive__list wrap">
        {projects.map((p, i) => (
          <li key={p.slug} data-cat={p.category} data-slug={p.slug} data-reveal="up" style={{ "--d": (i % 6) * 0.04 } as CSSProperties}>
            <Link href={`/work/${p.slug}`} className="row" data-preview-src={p.thumb ?? p.banner ?? p.cover}>
              <span className="row__n">{pad(i + 1)}</span>
              <span className="row__title">{p.title}</span>
              <span className="row__sum">{p.summary}</span>
              <span className="row__cat">{p.category}</span>
              <span className="row__year">{p.platform}</span>
              <span className="row__go">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="preview" data-preview aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" />
      </div>
    </div>
  );
}
