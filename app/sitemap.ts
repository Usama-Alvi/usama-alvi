import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { getProjects } from "@/lib/projects";

/** Built from content/projects, so a new project appears here on its own. */
export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();
  const edited = (slug: string) => {
    const file = path.join(process.cwd(), "content", "projects", `${slug}.json`);
    return fs.existsSync(file) ? fs.statSync(file).mtime : undefined;
  };
  return [
    { url: abs(), changeFrequency: "monthly", priority: 1 },
    { url: abs("/work"), changeFrequency: "weekly", priority: 0.9 },
    ...projects.map((p) => ({
      url: abs(`/work/${p.slug}`),
      lastModified: edited(p.slug),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [abs(p.banner ?? p.cover)],
    })),
  ];
}
