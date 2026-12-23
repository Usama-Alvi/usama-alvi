import { site, fullName } from "@/content/site";
import { abs } from "@/lib/seo";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-static";

/** A plain-text summary of the whole site for AI assistants (llmstxt.org format). */
export function GET() {
  const lines = [
    `# ${fullName}`,
    "",
    `> ${site.role} based in ${site.location}. ${site.description}`,
    "",
    "## Services",
    ...site.services.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Case studies",
    ...getProjects().map((p) => `- [${p.title}](${abs(`/work/${p.slug}`)}): ${p.summary} (${[p.category, p.platform, p.timeline].filter(Boolean).join(", ")})`),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    ...site.socials.map((s) => `- [${s.label}](${s.href})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
