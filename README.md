# Portfolio — Next.js

A creative, motion-rich portfolio: landing page, project archive and case-study pages.
Built with Next.js (App Router), plain CSS and a small built-in motion engine — **no extra libraries**, so it deploys to Vercel with zero setup.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Make it yours (10 minutes)

| What | Where |
|---|---|
| Name, role, city, time zone, email, socials, bio, services, process, numbers, tools | `content/site.ts` (everything marked `// ← replace`) |
| Your portrait (transparent cut-out for the hero) | `public/images/portrait.webp` |
| Regular portrait (About card + inline statement) | `public/images/portrait-full.webp` |
| Social share image | `public/images/og.jpg` (1200×630) |
| Colours, radius, fonts | top of `app/globals.css` (`--accent`, `--paper`, `--ink` …) and `app/layout.tsx` |

> The 8 projects in `content/projects/` are **samples** with placeholder text, images and metrics. Replace or delete them.

## Add a project (your nightly routine)

```bash
npm run new-project -- "Project Name"
```

This creates:

- `content/projects/project-name.json`: fill in the text
- `public/projects/project-name/`: drop in `cover.webp`, `screen-1.webp` …

Then `git add . && git commit -m "Add Project Name" && git push`. Vercel rebuilds and it's live in about a minute.
The archive, filters, counts and "next project" links all update on their own.

### Project fields

| Field | Notes |
|---|---|
| `title`, `summary`, `category`, `year`, `cover` | required. `category` drives the archive filters |
| `featured` | `true` shows it in the stacked cards on the home page (top 5) |
| `theme` | `"dark"`, `"light"` or `"accent"`: card colour on the home page |
| `order` | lower = earlier. Without it, newest year first |
| `draft` | `true` hides it without deleting |
| `role`, `timeline`, `platform`, `team`, `client`, `services`, `liveUrl` | meta row + chips |
| `clientSays`, `clientBy`, `problem`, `solution` | the short Problem / Solution cards at the top of a case study |
| `results` | three headline numbers: `[{ "value": "+34%", "label": "week-4 retention" }]` |
| `delivered`, `phases` | the "What I delivered" list and the weeks-per-phase bar: `[{ "name": "UI design", "weeks": 4 }]` |
| `overview`, `challenge`, `goal` | optional older long-form fields (not shown by the current layout) |
| `blocks` | the body of the case study (see below) |

### Content blocks

Mix and repeat in any order inside `"blocks": [ ... ]`:

```jsonc
{ "type": "text",    "label": "Research", "title": "Headline", "body": ["Para 1", "Para 2"] }
{ "type": "image",   "src": "/projects/x/screen-1.webp", "alt": "…", "caption": "…", "size": "wide" } // wide | full | inset
{ "type": "gallery", "columns": 2, "images": [{ "src": "…" }, { "src": "…" }] }
{ "type": "stats",   "label": "Outcome", "title": "Results", "items": [{ "value": "+38%", "label": "Retention" }] }
{ "type": "steps",   "label": "Approach", "title": "…", "items": [{ "title": "…", "body": "…" }] }
{ "type": "palette", "label": "Visual language", "title": "…", "colors": [{ "hex": "#FF4D1F", "name": "Signal" }] }
{ "type": "quote",   "text": "…", "by": "Name, Role" }
{ "type": "video",   "src": "/projects/x/demo.mp4", "poster": "/projects/x/cover.webp" }
```

Image tips: export as **WebP**, ~2000px wide for full-width shots, ~1600px for the rest. Next.js resizes them automatically.

## Deploy to Vercel

1. Create a new GitHub repository and push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import the repo → **Deploy** (no settings needed).
3. Put the live URL into `site.url` in `content/site.ts` (used for SEO and the sitemap).

## Motion: how it works

`lib/motion.ts` drives all animation from data-attributes, so you never edit it to add content:

| Attribute | Effect |
|---|---|
| `data-reveal="up / fade / scale / pop / clip / words / chars"` | animates in when scrolled into view |
| `data-progress` / `data-progress="pin"` | exposes scroll progress as `--p` for CSS |
| `data-parallax="0.1"` | parallax |
| `data-scrub` | words light up as you scroll (About statement) |
| `data-stack-card` | sticky cards that shrink as the next one arrives |
| `data-hscroll` | pinned horizontal scroll (Process) |
| `data-marquee` | bands that speed up with scroll velocity |
| `data-magnetic`, `data-tilt`, `data-cursor="View"` | hover interactions |
| `data-count="50"` | count-up numbers |

Animations respect the visitor's **reduced motion** setting.

## Chat launcher ("Ask Usama")

`components/Concierge.tsx` + the `[data-chat]` block in `lib/motion.ts`. It appears after the visitor scrolls a little, opens a centred panel with quick topic chips (one row, scrolls sideways). There is no text input: visitors tap a chip. Replies are **scripted** (whole-word keyword matching in the `intents` array) and end on a link or a pre-filled email: there is no backend. Edit the answers there. Your photo is `public/images/avatar.webp`; availability hours are in the `presence()` function.

## Notes

- Fonts are Familjen Grotesk (UI), Instrument Serif italic (accents) and JetBrains Mono (labels). Keep them across all pages.
- The navigation is sticky (frosted pill that shrinks on scroll) and there is no reading-progress bar. The Projects filter bar is not sticky.
- Placeholders still to replace in `content/site.ts`: `url`, client count, industries list, "50+" projects figure; and the sample quotes, results and phases in `content/projects/*.json`.
# usama-alvi
