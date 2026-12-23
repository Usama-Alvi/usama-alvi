import { Fragment } from "react";
import { site } from "@/content/site";
import { Spark } from "../Text";

/** One straight, slow line of skills that closes the hero. The list is doubled so the loop has no seam. */
export default function Strip() {
  return (
    <section className="strip" aria-label="What I do">
      <p className="sr-only">{site.marquee.join(", ")}</p>
      <div className="strip__track" aria-hidden>
        {[0, 1].map((half) => (
          <span className="strip__half" key={half}>
            {[...site.marquee, ...site.marquee].map((t, i) => (
              <Fragment key={i}>
                <span>{t}</span>
                <Spark className="strip__spark" />
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
