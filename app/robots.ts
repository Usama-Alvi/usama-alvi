import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

/* Search engines and AI assistants are all welcome. To keep one out, give it its own rule with disallow: "/". */
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI, allow: "/" },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
