import type { Block, Project, StorySection } from "@/lib/projects";

/** The story sections of a project: its own "story" array, or built from its existing fields and blocks. */
export function buildStory(p: Project): StorySection[] {
  if (p.story && p.story.length) return p.story;
  const blocks = p.blocks ?? [];
  const isVisual = (b: Block) => b.type === "image" || b.type === "video" || b.type === "gallery";
  const challenge: StorySection = { id: "challenge", label: "The challenge", body: p.problem ? [p.problem] : undefined, media: [] };
  const approach: StorySection = { id: "approach", label: "The approach", body: p.solution ? [p.solution] : undefined, chips: p.services, media: [] };
  const thinking: StorySection = { id: "thinking", label: "The thinking", media: [] };
  const details: StorySection = { id: "details", label: "The details", media: [] };
  let seenResearch = false;
  let gotFirst = false;
  for (const b of blocks) {
    if (b.type === "research") {
      thinking.media!.push(b);
      seenResearch = true;
    } else if (seenResearch) {
      details.media!.push(b);
    } else if (!gotFirst && isVisual(b)) {
      challenge.media!.push(b);
      gotFirst = true;
    } else {
      approach.media!.push(b);
    }
  }
  return [challenge, approach, thinking, details].filter((s) => s.body || s.chips || (s.media && s.media.length));
}
