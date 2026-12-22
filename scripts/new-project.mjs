// Usage:  npm run new-project -- "Project Name"
// Creates content/projects/<slug>.json and public/projects/<slug>/ ready for your images.
import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.log('Usage: npm run new-project -- "Project Name"');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const file = path.join("content", "projects", `${slug}.json`);
if (fs.existsSync(file)) {
  console.log(`Already exists: ${file}`);
  process.exit(1);
}
const img = (n) => `/projects/${slug}/screen-${n}.webp`;
const data = {
  title,
  summary: "One line that says what this project is and why it matters.",
  category: "Mobile App",
  year: String(new Date().getFullYear()),
  cover: `/projects/${slug}/cover.webp`,
  theme: "light",
  featured: false,
  role: "Lead Product Designer",
  timeline: "8 weeks",
  platform: "iOS & Android",
  team: "1 PM · 3 Engineers",
  services: ["UX Research", "UI Design", "Prototyping"],
  overview: "What the product is, who it's for and what you were asked to do.",
  challenge: "The problem in one or two sentences.",
  goal: "What success looked like.",
  blocks: [
    { type: "image", src: img(1), alt: `${title} key screens`, size: "wide" },
    { type: "text", label: "Research", title: "Headline for this section", body: ["Paragraph one.", "Paragraph two."] },
    { type: "gallery", columns: 2, images: [{ src: img(2) }, { src: img(3) }] },
    { type: "stats", label: "Outcome", title: "Results", items: [{ value: "+40%", label: "What improved" }] },
  ],
};
fs.mkdirSync(path.join("public", "projects", slug), { recursive: true });
fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
console.log(`✔ Created ${file}`);
console.log(`✔ Put images in public/projects/${slug}/  (cover.webp, screen-1.webp, …)`);
