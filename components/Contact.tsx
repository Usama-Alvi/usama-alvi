import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, Words } from "./Text";

/**
 * Footer — built around one job: make it effortless to start a conversation.
 * Left: the ask. Right: a tiny composer (pick topics → pre-filled email).
 * Below: the facts a remote client wants (local time, reply time, links).
 */
export default function Contact() {
  const year = new Date().getFullYear();
  const d = (n: number) => ({ "--d": n }) as CSSProperties;
  const topics = [...site.services.map((s) => s.title), "A full-time hire"];
  const subject = encodeURIComponent("Hello Usama — new enquiry");

  return (
    <footer className="contact fx" id="contact">
      <div className="wrap fx__main">
        <div className="fx__ask">
          <span className="tag tag--dark" data-reveal="fade">Contact</span>
          <h2 className="contact__title" data-reveal="words">
            <Words text="Got a product" />
            <br />
            <em>
              <Words text="worth building?" start={3} />
            </em>
          </h2>
          <p className="fx__lead" data-reveal="up" style={d(0.25)}>
            Tell me what you&rsquo;re building. Pick what fits, and the email is half-written for you.
          </p>
        </div>

        <div className="fx__pick" data-composer data-email={site.email}>
          <span className="fx__status" data-reveal="fade" style={d(0.15)}>
            <i aria-hidden /> {site.available ? "Taking on new work" : "Currently booked"}
          </span>

          <p className="fx__sentence" data-reveal="up" style={d(0.2)}>
            I&rsquo;d love help with{" "}
            {topics.map((t, i) => (
              <span key={t}>
                <button type="button" className="fx__word" data-topic={t} aria-pressed="false">
                  {t.toLowerCase().replace("ux ", "UX ")}
                </button>
                {i < topics.length - 2 ? ", " : i === topics.length - 2 ? " or " : "."}
              </span>
            ))}
          </p>
          <p className="fx__help" data-reveal="fade" style={d(0.3)}>
            Tap what fits, I&rsquo;ll get the context in the subject line.
          </p>

          <div className="fx__send" data-reveal="up" style={d(0.35)}>
            <a href={`mailto:${site.email}?subject=${subject}`} className="btn btn--accent" data-compose-send data-magnetic="0.25">
              <span data-compose-label>Write the email</span>
              <span className="btn__ico"><Arrow /></span>
            </a>
          </div>
        </div>
      </div>

      <div className="wrap">
        <dl className="fx__facts" data-reveal="up" style={d(0.1)}>
          <div>
            <dt>Right now</dt>
            <dd>
              <b data-clock={site.timeZone}>--:--</b> {site.location.split(",")[0]}{" "}
              <span className="fx__part" data-daypart={site.timeZone} />
            </dd>
          </div>
          <div>
            <dt>Response time</dt>
            <dd>{site.glance.reply.replace(/^Usually replies /, "Usually ")}</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd className="fx__social">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <Arrow />
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="fx__bottom">
        <div className="wrap fx__row">
          <span>© {year} · All rights reserved</span>
          <a href="#top" data-top className="fx__top">
            Back to top <span><Arrow dir="n" /></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
