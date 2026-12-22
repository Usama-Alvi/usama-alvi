import Link from "next/link";
import type { Project } from "@/lib/projects";
import WorkSlider from "./WorkSlider";
import { Arrow } from "../Text";
import SectionHead from "../SectionHead";

/** Selected work: horizontal slider with arrows and a progress bar. */
export default function Featured({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section className="work" id="work" data-expand>
      <div className="wrap">
        <SectionHead
          tag="Case studies"
          title="Selected"
          accent="work"
          tone="dark"
        />
      </div>

      <WorkSlider projects={projects} />

      <div className="wrap work__more">
        <Link href="/work" className="btn btn--accent" data-magnetic="0.3">
          View full portfolio <span className="btn__ico"><Arrow /></span>
        </Link>
      </div>
    </section>
  );
}
