import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import type { Project } from "@/lib/projects";
import { Arrow } from "../Text";
import SectionHead from "../SectionHead";
import { IndustryIcon } from "./industryIcons";

/** ["a", "b", "c"] -> "a, b and c" */
const listJoin = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] ?? "");

/** "At a glance" as a bento grid: each figure in its own kind of card. */
export default function Numbers({ covers }: { covers: Project[] }) {
  const g = site.glance;
  const now = new Date().getFullYear();
  const ticks: (string | number)[] = [g.startYear, ...[2022, 2024].filter((y) => y > g.startYear && y < now), "Present"];
  const d = (n: number) => ({ "--d": `${n * 90}ms` }) as CSSProperties;

  return (
    <section className="glance gl">
      <div className="wrap">
        <SectionHead
          tag="At a glance"
          title="The work,"
          accent="in numbers"
        />

        <div className="gl__grid">
          {/* projects — dark, real covers */}
          <Link href="/work" className="gc gc--projects" data-reveal="up" style={d(0)}>
            <span className="gc__label">Products shipped</span>
            <b className="gc__num" data-count={g.projects} data-suffix="+">{g.projects}+</b>
            <p className="gc__note">From first sketch to launch, on web and mobile.</p>
            <span className="gc__covers" aria-hidden>
              {covers.slice(0, 4).map((p, i) => (
                <span key={p.slug} style={{ "--i": i } as CSSProperties}>
                  <Image src={p.thumb ?? p.banner ?? p.cover} alt="" width={320} height={240} sizes="180px" />
                </span>
              ))}
            </span>
            <span className="gc__cta">
              Browse all {covers.length} case studies <span className="gc__go"><Arrow /></span>
            </span>
          </Link>

          {/* years — filling timeline */}
          <div className="gc gc--years" data-reveal="up" style={d(1)}>
            <span className="gc__label">Years designing</span>
            <b className="gc__num gc__num--sm" data-count={g.years} data-suffix="+">{g.years}+</b>
            <div className="gc__timeline" aria-hidden>
              <div className="gc__track"><i /></div>
              <div className="gc__ticks">
                {ticks.map((y) => (
                  <span key={y}>{y}</span>
                ))}
              </div>
            </div>
          </div>

          {/* clients — the one solid accent card */}
          <div className="gc gc--clients" data-reveal="up" style={d(2)}>
            <span className="gc__label">Happy clients</span>
            <b className="gc__num gc__num--sm" data-count={g.clients} data-suffix="+">{g.clients}+</b>
            <p className="gc__note">Founders, startups and product teams I have worked with.</p>
          </div>

          {/* industries */}
          <div className="gc gc--industries" data-reveal="up" style={d(3)}>
            <span className="gc__label">Industries</span>
            <ul className="gc__inds">
              {g.industries.map((t) => (
                <li key={t}>
                  <span className="gc__ico" aria-hidden><IndustryIcon name={t} /></span>
                  <span>
                    <b>{t}</b>
                  </span>
                </li>
              ))}
            </ul>
            {/* the domains that do not get an icon tile: one quiet line */}
            <p className="gc__more">
              Beyond these, I have also worked in {listJoin(g.moreIndustries)} and a few other areas.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
