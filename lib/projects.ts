import fs from "node:fs";
import path from "node:path";

/* ── Content blocks you can use inside a project's "blocks" array ── */
export type Block =
  | { type: "text"; label?: string; title?: string; body: string | string[] }
  | { type: "image"; src: string; alt?: string; caption?: string; size?: "full" | "wide" | "inset"; ratio?: number }
  | { type: "gallery"; images: { src: string; alt?: string }[]; columns?: 2 | 3; caption?: string }
  | { type: "stats"; label?: string; title?: string; items: { value: string; label: string }[] }
  | { type: "quote"; text: string; by?: string }
  | { type: "steps"; label?: string; title?: string; items: { title: string; body: string }[] }
  | { type: "palette"; label?: string; title?: string; colors: { hex: string; name?: string }[] }
  | { type: "video"; src: string; poster?: string; caption?: string }
  /** the same section for different audiences, chosen with tabs */
  | { type: "switch"; ratio: number; items: { label: string; src: string; alt?: string }[] }
  /** the research behind the work: a few hard facts + what they taught you */
  | { type: "research"; label?: string; title?: string; facts: { value: string; label: string }[]; insights: { title: string; body: string; quote?: string }[] }
  /** before / after with a drag handle */
  | { type: "compare"; label?: string; title?: string; before: { src: string; alt?: string }; after: { src: string; alt?: string }; caption?: string }
  /** design decisions: what you changed, the evidence, the effect */
  | { type: "decisions"; label?: string; title?: string; items: { title: string; why: string; result: string }[] }
  /** a user flow; mark where people got stuck ("pain") and what you changed ("fix") */
  | { type: "flow"; label?: string; title?: string; steps: { label: string; note?: string; state?: "pain" | "fix" }[]; caption?: string };

/** A section of a "story" layout case study */
export type StorySection = {
  id: string;
  label: string;
  body?: string[];
  chips?: string[];
  /** visuals shown full width under the text (any block) */
  media?: Block[];
};

export type Project = {
  slug: string;
  title: string;
  /** Short line under the title */
  summary: string;
  category: string;
  year: string;
  cover: string;
  /** "dark" | "light" | "accent" — colour of the card on the home page */
  theme?: "dark" | "light" | "accent";
  featured?: boolean;
  /** lower numbers come first; falls back to year */
  order?: number;
  /** hide from the site without deleting the file */
  draft?: boolean;
  client?: string;
  role?: string;
  timeline?: string;
  platform?: string;
  team?: string;
  services?: string[];
  liveUrl?: string;
  /** A real line from the client or a user, shown as the hook */
  clientSays?: string;
  clientBy?: string;
  problem?: string;
  solution?: string;
  results?: { value: string; label: string }[];
  /** what you handed over */
  delivered?: string[];
  /** timeline split, weeks per phase */
  phases?: { name: string; weeks: number; delivers?: string[] }[];
  overview?: string;
  challenge?: string;
  goal?: string;
  blocks?: Block[];
  /** default "story" = work-first layout (metric cards, story sections, side nav, sticky bar); "classic" = the older short layout */
  layout?: "story" | "classic";
  /** width / height of the cover image, when it is not 4:3 */
  coverRatio?: number;
  /** case-study banner, when it differs from the card thumbnail (coverRatio then describes it) */
  banner?: string;
  /** card thumbnail: the design as a framed mockup, same composition for every project */
  thumb?: string;
  /** big opening headline for the story layout */
  intro?: string;
  /** statement card next to the metrics */
  card?: { label?: string; text: string; by?: string };
  story?: StorySection[];
};

const DIR = path.join(process.cwd(), "content", "projects");

let cache: Project[] | null = null;

export function getProjects(): Project[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")) : [];
  const list = files
    .map((file) => {
      const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8")) as Omit<Project, "slug"> & {
        slug?: string;
      };
      return { ...raw, slug: raw.slug ?? file.replace(/\.json$/, "") } as Project;
    })
    .filter((p) => !p.draft)
    .sort((a, b) => {
      const ao = a.order ?? 9999;
      const bo = b.order ?? 9999;
      if (ao !== bo) return ao - bo;
      return String(b.year).localeCompare(String(a.year));
    });
  cache = list;
  return list;
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function getFeatured(limit = 5) {
  const all = getProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export function getNext(slug: string) {
  const all = getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}

export function getCategories() {
  const map = new Map<string, number>();
  for (const p of getProjects()) map.set(p.category, (map.get(p.category) ?? 0) + 1);
  return [...map.entries()].map(([name, count]) => ({ name, count }));
}

export const pad = (n: number) => String(n).padStart(2, "0");
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
