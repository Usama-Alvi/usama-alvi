import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import type { Project } from "@/lib/projects";
import { Arrow, Spark, Words } from "../Text";

/**
 * Headline-led hero: centred headline sitting behind a portrait that rises from
 * the bottom (hair overlaps the lettering a little, every word stays readable),
 * with a large pointer-driven spotlight on the portrait.
 * The person's name is intentionally not shown here.
 */
export default function Hero({ latest, projects = [] }: { latest?: Project; projects?: Project[] }) {
  const covers = projects.slice(0, 4);
  const ring = `${site.role} ✦ ${site.location.split(",")[0]} ✦ ${new Date().getFullYear()} ✦ `;
  const [l1, l2] = ["Designing calm products", "for complex problems."];
  const d = (n: number) => ({ "--d": n }) as CSSProperties;

  return (
    <section className="mh" id="top" data-hero>
      <div className="mh__glow" aria-hidden />

      <div className="mh__copy">
        <h1 className="mh__title" data-reveal="words">
          <span className="sr-only">{site.role} — </span>
          <span className="mh__l1"><Words text={l1} /></span>
          <em className="mh__l2"><Words text={l2} start={3} /></em>
        </h1>
      </div>

      <div className="mh__stage">
        {/* quiet orbit around the head — passes behind it */}
        <svg className="mh__orbit" viewBox="0 0 600 220" aria-hidden>
          <path id="mhorbit" d="M300 10a290 100 0 1 0 0.01 0z" />
          <circle r="5" className="mh__orbit-dot">
            <animateMotion dur="16s" repeatCount="indefinite">
              <mpath href="#mhorbit" />
            </animateMotion>
          </circle>
          <circle r="2.5" className="mh__orbit-dot mh__orbit-dot--b">
            <animateMotion dur="16s" begin="-8s" repeatCount="indefinite">
              <mpath href="#mhorbit" />
            </animateMotion>
          </circle>
        </svg>
        {/* the headline sits BEHIND this; only the top of the hair overlaps it */}
        <div className="mh__portrait" data-reveal="scale">
          <Image src="/images/portrait.webp" alt="Portrait" width={1000} height={1015} priority sizes="(max-width: 760px) 90vw, 42vw" />
        </div>
      </div>


      {/* the spotlight: a round pool of light that follows the pointer */}
      <span className="mh__spot" aria-hidden />

      <div className="mh__badge" data-reveal="fade" aria-hidden>
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="mhring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
          </defs>
          <text>
            <textPath href="#mhring" textLength="448" lengthAdjust="spacing">{ring.toUpperCase()}</textPath>
          </text>
        </svg>
        <Spark className="mh__badge-spark" />
      </div>

      <div className="mh__dock">
        <p className="mh__sub" data-reveal="up" style={d(0.45)}> {site.description} </p>
        <div className="mh__ctas" data-reveal="up" style={d(0.6)}>
          <Link href="/work" className="btn btn--dark" data-magnetic="0.3">
            View my work <span className="btn__ico"><Arrow /></span>
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn--ghost" data-magnetic="0.3">
            Get in touch
          </a>
        </div>
      </div>

      <div className="mh__social hero__social" data-reveal="fade" style={d(0.8)}>
        <span>Find me on</span>
        <div>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              {s.short}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
