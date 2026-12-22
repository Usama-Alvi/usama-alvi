import type { ReactNode } from "react";
import { Tag, Words } from "./Text";

/**
 * The one section header used everywhere: label, headline (plain + serif accent),
 * and a short sub copy (with an optional action) aligned to the right.
 */
export default function SectionHead({
  tag,
  title,
  accent,
  intro,
  action,
  tone,
  as: H = "h2",
}: {
  tag: string;
  title: string;
  accent: string;
  intro?: ReactNode;
  action?: ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  const n = title.split(" ").length;
  return (
    <div className="sv__head">
      <div>
        <Tag tone={tone}>{tag}</Tag>
        <H className="display" data-reveal="words">
          <Words text={title} /> <em className="serif"><Words text={accent} start={n} /></em>
        </H>
      </div>
      {(intro || action) && (
        <div className="sv__intro" data-reveal="up">
          {intro && <p>{intro}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
