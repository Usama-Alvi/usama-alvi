import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    { url: base, priority: 1 },
    { url: `${base}/work`, priority: 0.9 },
    ...getProjects().map((p) => ({ url: `${base}/work/${p.slug}`, priority: 0.7 })),
  ];
}
