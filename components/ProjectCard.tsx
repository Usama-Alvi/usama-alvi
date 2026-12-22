import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";
import Media from "./Media";
import { Arrow } from "./Text";

/** One project as a card: cover, category and platform, title, summary, and a clear way in. */
export default function ProjectCard({ p, index, sizes }: { p: Project; index: number; sizes?: string }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="pcard pj"
      data-reveal="up"
      data-cat={p.category}
      data-slug={p.slug}
      style={{ "--d": (index % 3) * 0.08 } as CSSProperties}
    >
      <div className="pj__img" data-fit="fill">
        {/* full-bleed: the design itself fills the card */}
        <Media src={p.thumb ?? p.banner ?? p.cover} alt={p.title} sizes={sizes ?? "(max-width: 860px) 100vw, 60vw"} quality={92} />
        <span className="pj__chip"><em>{p.category}</em></span>
      </div>
      {p.platform && <span className="pj__platform">{p.platform}</span>}
      <div className="pj__head">
        <h3>{p.title}</h3>
      </div>
      <p>{p.summary}</p>
      <span className="pj__link">
        <span className="pj__linktext">View case study</span>
        <Arrow />
      </span>
    </Link>
  );
}
