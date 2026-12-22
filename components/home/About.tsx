import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, Tag, Words } from "../Text";

/**
 * About: not a second introduction (the hero does that). It shows how I decide,
 * as "this over that" rows, plus where I am and what I work in.
 */
export default function About() {
  const d = (n: number) => ({ "--d": n }) as CSSProperties;

  return (
    <section className="about" id="about">
      <div className="wrap hw">
        <div className="hw__head">
          <Tag>About me</Tag>
          <h2 className="hw__title" data-reveal="words">
            <Words text="How I make decisions" />
          </h2>
          <p className="hw__where" data-reveal="up" style={d(0.1)}>
            Good design is mostly choosing what to leave out. These four rules help me choose.
          </p>
          <a href={`mailto:${site.email}`} className="btn btn--dark" data-reveal="up" data-magnetic="0.3" style={d(0.15)}>
            Say hello <span className="btn__ico"><Arrow /></span>
          </a>
        </div>

        <ol className="hw__list">
          {site.principles.map((p, i) => (
            <li key={p.pick} className="hw__row" data-reveal="up" style={d(i * 0.06)}>
              <span className="hw__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                {p.pick} <em>over</em> <s>{p.other}</s>
              </h3>
              <p>{p.line}</p>
            </li>
          ))}
        </ol>

        <div className="hw__tools" data-reveal="fade">
          <span>Toolkit</span>
          <ul>
            {site.tools.map((t) => (
              <li key={t}>
                {/* logo from public/tools/<name>.svg; the name beside it is the label */}
                <img src={`/tools/${t.toLowerCase()}.svg`} alt="" width={18} height={18} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
