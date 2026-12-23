import type { CSSProperties } from "react";
import type { Block } from "@/lib/projects";
import { pad } from "@/lib/projects";
import Media from "./Media";
import Switcher from "./Switcher";
import { Spark, Tag, Words } from "./Text";

/** Pick black or white text for a swatch background. */
function onColor(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#101010" : "#fbfaf7";
}

function Head({ n, label, title }: { n: number; label?: string; title?: string }) {
  return (
    <div className="blk__head">
      {label && <Tag n={pad(n)}>{label}</Tag>}
      {title && (
        <h2 className="blk__title" data-reveal="words">
          <Words text={title} />
        </h2>
      )}
    </div>
  );
}

/** Renders the "blocks" array of a project JSON file. */
export default function Blocks({ blocks, start = 2 }: { blocks: Block[]; start?: number }) {
  let n = start;
  return (
    <>
      {blocks.map((b, i) => {
        const num = "label" in b && b.label ? n++ : n;
        switch (b.type) {
          case "text": {
            const paras = Array.isArray(b.body) ? b.body : [b.body];
            return (
              <section className="blk blk--text wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <div className="blk__body">
                  {paras.map((p, j) => (
                    <p key={j} data-reveal="up">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            );
          }
          case "image":
            return (
              <figure className={`blk blk--image blk--${b.size ?? "wide"}`} key={i} data-progress>
                <div className="blk__frame" data-reveal="clip" style={b.ratio ? { aspectRatio: String(b.ratio) } : undefined}>
                  <Media quality={92} src={b.src} alt={b.alt} parallax={b.ratio ? undefined : 0.05} sizes={b.size === "inset" ? "(max-width: 900px) 100vw, 60vw" : "100vw"} />
                </div>
              </figure>
            );
          case "gallery":
            return (
              <figure className="blk blk--gallery wrap" key={i}>
                <div className="gallery" style={{ "--cols": b.columns ?? 2 } as CSSProperties}>
                  {b.images.map((im, j) => (
                    <div className="gallery__item" key={j} data-reveal="clip" style={{ "--d": j * 0.12 } as CSSProperties}>
                      <Media quality={92} src={im.src} alt={im.alt} sizes="(max-width: 760px) 100vw, 50vw" />
                    </div>
                  ))}
                </div>
              </figure>
            );
          case "stats":
            return (
              <section className="blk blk--stats" key={i}>
                <div className="wrap">
                  <Head n={num} label={b.label} title={b.title} />
                  <div className="metrics">
                    {b.items.map((it, j) => (
                      <div className="metric" key={j} data-reveal="up" style={{ "--d": j * 0.1 } as CSSProperties}>
                        <b>{it.value}</b>
                        <span>{it.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          case "quote":
            return (
              <section className="blk blk--quote wrap" key={i}>
                <Spark className="quote__spark" />
                <blockquote className="serif" data-reveal="words">
                  <Words text={`“${b.text}”`} />
                </blockquote>
                {b.by && <cite data-reveal="fade">{b.by}</cite>}
              </section>
            );
          case "steps":
            return (
              <section className="blk blk--steps wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <ol className="steps">
                  {b.items.map((it, j) => (
                    <li key={j} data-reveal="up" style={{ "--d": j * 0.08 } as CSSProperties}>
                      <span className="steps__n">{pad(j + 1)}</span>
                      <h3>{it.title}</h3>
                      <p>{it.body}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "palette":
            return (
              <section className="blk blk--palette wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <div className="palette">
                  {b.colors.map((c, j) => (
                    <div
                      className="swatch"
                      key={j}
                      data-reveal="up"
                      style={{ "--c": c.hex, "--d": j * 0.08, color: onColor(c.hex) } as CSSProperties}
                    >
                      <span>{c.name}</span>
                      <code>{c.hex}</code>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "switch":
            return <Switcher key={i} items={b.items} ratio={b.ratio} />;
          case "video":
            return (
              <figure className="blk vstage" key={i}>
                <div className="vstage__frame" data-reveal="up">
                  <video src={b.src} poster={b.poster} autoPlay muted loop playsInline />
                </div>
              </figure>
            );
          case "research":
            return (
              <section className="blk rs wrap" key={i}>
                <div className="rs__panel">
                  <Head n={num} label={b.label} title={b.title} />
                  <p className="rs__line">
                    {b.facts.map((f, j) => (
                      <span key={j}>
                        <b>{f.value}</b> {f.label}
                      </span>
                    ))}
                  </p>
                  <ul className="rs__list">
                    {b.insights.map((it, j) => (
                      <li key={j} data-reveal="up" style={{ "--d": j * 0.08 } as CSSProperties}>
                        <h3>{it.title}</h3>
                        <p>{it.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          case "compare":
            return (
              <section className="blk cmpb wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <figure className="cmp" data-reveal="up">
                  <div className="cmp__frame">
                    <div className="cmp__img cmp__img--before">
                      <Media quality={92} src={b.before.src} alt={b.before.alt ?? "Before"} sizes="(max-width: 900px) 100vw, 90vw" />
                    </div>
                    <div className="cmp__img cmp__img--after">
                      <Media quality={92} src={b.after.src} alt={b.after.alt ?? "After"} sizes="(max-width: 900px) 100vw, 90vw" />
                    </div>
                    <span className="cmp__tag cmp__tag--before">Before</span>
                    <span className="cmp__tag cmp__tag--after">After</span>
                    <span className="cmp__line" aria-hidden>
                      <i />
                    </span>
                    <input className="cmp__range" type="range" min="0" max="100" defaultValue="50" aria-label="Drag to compare before and after" />
                  </div>
                </figure>
              </section>
            );
          case "decisions":
            return (
              <section className="blk dc wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <div className="dc__table" role="table">
                  <div className="dc__hd" role="row" aria-hidden>
                    <span />
                    <span>Decision</span>
                    <span>Because</span>
                    <span>Effect</span>
                  </div>
                  {b.items.map((it, j) => (
                    <div className="dc__row" role="row" key={j} data-reveal="up" style={{ "--d": j * 0.07 } as CSSProperties}>
                      <span className="dc__n">{pad(j + 1)}</span>
                      <h3 className="dc__t">{it.title}</h3>
                      <p className="dc__why" data-k="Because">{it.why}</p>
                      <p className="dc__fx" data-k="Effect">{it.result}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "flow":
            return (
              <section className="blk fl wrap" key={i}>
                <Head n={num} label={b.label} title={b.title} />
                <ol className="fl__chain" style={{ "--n": b.steps.length } as CSSProperties}>
                  {b.steps.map((st, j) => (
                    <li key={j} className={`fl__node ${st.state ? `fl__node--${st.state}` : ""}`} data-reveal="up" style={{ "--d": j * 0.08 } as CSSProperties}>
                      {st.state && <em>{st.state === "pain" ? "Drop-off" : "Fixed"}</em>}
                      <b>{st.label}</b>
                      {st.note && <span>{st.note}</span>}
                    </li>
                  ))}
                </ol>
                {b.caption && <p className="fl__cap">{b.caption}</p>}
              </section>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
