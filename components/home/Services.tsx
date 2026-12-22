import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow } from "../Text";
import SectionHead from "../SectionHead";

/** Services as four cards: what I do, and the case study that proves it. */
export default function Services(_: { projects?: unknown }) {
  const items = site.services;

  return (
    <section className="services sv">
      <div className="wrap">
        <SectionHead
          tag="Services"
          title="One designer,"
          accent="the whole journey"
          action={
            <a href={`mailto:${site.email}`} className="btn btn--dark" data-magnetic="0.3">
              Start a project <span className="btn__ico"><Arrow /></span>
            </a>
          }
        />

        <ul className="sv__grid">
          {items.map((s, i) => (
            <li key={s.title} data-reveal="up" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
              <div className="sv__card">
                <b className="sv__num">0{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
