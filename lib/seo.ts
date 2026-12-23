import { site, fullName } from "@/content/site";
import type { Project } from "./projects";

export const base = site.url.replace(/\/$/, "");
export const abs = (p = "/") => (p.startsWith("http") ? p : `${base}${p === "/" ? "" : p}`);

/** Shared social-preview settings. Next replaces (not merges) openGraph per page, so every page spreads this. */
export const og = { siteName: fullName, locale: "en_US", type: "website" as const };
export const ogImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Designing calm products for complex problems" };

const person = { "@id": `${base}/#person` };

export const siteGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      ...person,
      name: fullName,
      jobTitle: site.role,
      description: site.description,
      url: abs(),
      image: abs("/images/portrait.webp"),
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      knowsAbout: site.marquee,
      sameAs: site.socials.map((s) => s.href),
    },
    { "@type": "WebSite", "@id": `${base}/#website`, name: fullName, url: abs(), inLanguage: "en", publisher: person },
  ],
});

export const workGraph = (list: Project[]) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Portfolio",
  url: abs("/work"),
  author: person,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: abs(`/work/${p.slug}`) })),
  },
});

export const caseGraph = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: p.title,
      headline: p.summary,
      description: p.intro ?? p.summary,
      url: abs(`/work/${p.slug}`),
      image: abs(p.banner ?? p.cover),
      genre: p.category,
      author: person,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", "/"],
        ["Portfolio", "/work"],
        [p.title, `/work/${p.slug}`],
      ].map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(url) })),
    },
  ],
});
