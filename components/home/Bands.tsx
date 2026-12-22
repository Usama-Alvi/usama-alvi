import { Fragment } from "react";
import { site } from "@/content/site";
import { Spark } from "../Text";

function Row() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <span className="marquee__half">
      {items.map((t, i) => (
        <Fragment key={i}>
          <span>{t}</span>
          <Spark className="marquee__spark" />
        </Fragment>
      ))}
    </span>
  );
}

/** Two crossing marquee bands that speed up as you scroll. */
export default function Bands() {
  return (
    <section className="bands" aria-label="What I do" data-reveal="bands">
      <div className="band band--accent" data-marquee data-dir="1" data-speed="0.5">
        <div className="marquee__track">
          <Row />
          <Row />
        </div>
      </div>
      <div className="band band--dark" data-marquee data-dir="-1" data-speed="0.7">
        <div className="marquee__track">
          <Row />
          <Row />
        </div>
      </div>
    </section>
  );
}
