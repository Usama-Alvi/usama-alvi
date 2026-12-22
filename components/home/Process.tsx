import { site } from "@/content/site";
import type { Project } from "@/lib/projects";
import SectionHead from "../SectionHead";

/**
 * Process as a compact tabbed explorer on the dark band:
 * pick a phase on the left, read what happens on the right. Everything fits one screen.
 */
export default function Process(_: { projects?: Project[] }) {
  const phases = site.process;
  return (
    <section className="ph" data-tabs data-expand>
      <div className="wrap">
        <SectionHead
          tag="Process"
          title="Four phases,"
          accent="no black box"
          tone="dark"
        />

        <div className="ph__body" data-reveal="up">
          <div className="ph__tabs" role="tablist" aria-label="Process phases">
            {phases.map((s, i) => (
              <button
                key={s.word}
                type="button"
                role="tab"
                id={`ph-tab-${i}`}
                aria-controls={`ph-panel-${i}`}
                aria-selected={i === 0}
                tabIndex={i === 0 ? 0 : -1}
                className="ph__tab"
                data-tab
              >
                <span className="ph__n">0{i + 1}</span>
                <span className="ph__name">{s.word}</span>
                <span className="ph__time">{s.time}</span>
              </button>
            ))}
          </div>

          <div className="ph__panels">
            {phases.map((s, i) => (
              <div
                key={s.word}
                role="tabpanel"
                id={`ph-panel-${i}`}
                aria-labelledby={`ph-tab-${i}`}
                className={`ph__panel${i === 0 ? " is-active" : ""}`}
                data-panel
                hidden={i !== 0}
              >
                <p className="ph__line">{s.line}</p>
                <ul className="ph__items">
                  {s.steps.map((x) => (
                    <li key={x.t}>
                      <b>{x.t}</b>
                      <span>{x.d}</span>
                    </li>
                  ))}
                </ul>
                <span className="ph__ghost" aria-hidden>0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
