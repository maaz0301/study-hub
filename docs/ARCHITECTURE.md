# StudyHub architecture (Step 0 audit, 2026-12-09)

## Stack
- **Framework:** Next.js 15.5 (App Router), React 19.1, TypeScript.
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"`) plus one large hand-written `src/app/globals.css` (~47 KB). Colors come from CSS variables on `:root` (`--bg`, `--panel`, `--text`, `--brand`, `--border`, `--radius` and others). Light is the default, and dark applies through `prefers-color-scheme` or `data-theme="dark"`. Many components also use inline `style={{…}}` objects.
- **Fonts:** Inter and JetBrains Mono through `next/font/google`.
- **Runtime dependencies:** `@electric-sql/pglite` (Postgres lab), `mingo` (Mongo lab), `mongodb` (progress and accounts).

## Content pipeline
- Sources live in `content/sources` (.docx/.html/.md), `content/authored`, `content/lessons`, `content/simple` and `content/extra`. `content/topics.json` now holds only build settings per file (slug, handler, importParts).
- `scripts/build-content.mjs` runs before `dev` and before `build`. It uses mammoth, cheerio, marked and highlight.js, and the `diagrams*.mjs` scripts add the SVG diagrams. Its output is `src/content/generated/index.json`, one JSON file per topic (18 files, 13 MB in total, the largest being react-node at 1.3 MB) and `public/search-index.json`.
- `src/lib/content.ts` reads the generated JSON with `getIndex()` and `getTopic()`. All stats (sections, questions, visuals) are computed by the build script. They are not typed in by hand.

## Topic registry (Step 2)
- `content/registry.json` is the single list of topics and groups. Each topic has id, title, subtitle, emoji, accent, group, level, estimatedHours, tags, prerequisites, order, status, updatedAt and `sources` (one or more files). Types are in `src/lib/registry.ts`.
- The build checks the registry (it stops with a message on bad entries), builds each source file once, then assembles each registry topic from its sources. `idPrefix`/`titlePrefix` keep merged part ids unique; `only`/`skip` pick parts by id. Files not in the registry show under "Your notes" as drafts.
- Merges: Redis, MQTT and Kafka are now `messaging` (35 lessons in one tutorial); LeetCode JS is folded into `leetcode` (parts prefixed `js-`).
- `aliases` list old slugs. The build writes `src/content/generated/redirects.json` (topic, tabs, parts and each tutorial lesson); `next.config.ts` serves them as 301s.
- It also writes `progress-migrations.json` (old `slug:n` lesson key → new key). `src/lib/progress.ts` applies it once per browser (version key `study-hub-progress-version`) and updates the server copy.
- Home sections, the Topics menu and the footer all group by registry group order (`categories()` in `src/lib/content.ts`); empty groups are hidden.

## Lesson template (Step 3)
- Lessons are written as one Markdown file each in `content/lesson-pages/<topic>/` (format: `docs/LESSONS.md`). The build (`applyLessonPages` in `scripts/build-content.mjs`) checks the blocks, renders them in the fixed order (Plain English, Key idea, Diagram, Worked example, Code, Complexity, Common mistakes, Self-check) and replaces the matching old section in place, keeping its id.
- Such sections carry `template` data; `src/components/Lesson.tsx` renders them with a pattern badge, level, time, languages and a prerequisites line. Other sections render as before.
- `scripts/convert-lessons.mjs` drafts lesson files from old-format Markdown. Migrated so far: the 8 easy linked-list problems.

## Routing
| Route | What it shows |
|---|---|
| `/` | Home: hero, stats strip, labs teaser, diagrams teaser, learning-path roadmap, topic grid per category, an "Add your own files" box |
| `/topics/[slug]` | Topic overview (the layout adds a hero and tabs) |
| `/topics/[slug]/tutorial/[n]` | Step-by-step lessons, with a sidebar, prev/next links, a done button and a progress bar |
| `/topics/[slug]/interview` | Interview Q&A hub: a drill (TopicDrill) and question-section cards |
| `/topics/[slug]/[part]` | One part's collapsible Q&A sections (PartReader) |
| `/topics/[slug]/quiz`, `/visuals`, `/lab`, `/original` | Quiz, animated diagrams, playground labs, the original HTML |
| `/login`, `/api/auth/*`, `/api/progress` | Accounts and progress sync |

## Search
`CommandPalette.tsx` (Ctrl K or `/`) fetches `/search-index.json` the first time it opens and filters it on the client. No search library is used.

## Progress
`src/lib/progress.ts` saves finished lessons to localStorage straight away. It then syncs them to MongoDB through `/api/progress`, keyed by a device id, or by the user once signed in (cookie session, `SESSION_SECRET`). If `MONGODB_URI` is not set, the site still works with local progress only.

## Labs / runners
`src/lib/labs.ts` maps each topic to its labs. The labs live in `src/components/labs/*` (SQL with PGlite, Mongo with mingo, .NET simulators, JS event loop, LeetCode, messaging, automation, agents, voice). `src/lib/runners.ts` (15 KB) holds runner logic. Step 9 should reuse these.

## Deploy
- Vercel project `study-hub` (`.vercel/project.json`). The README says it deploys on every push to `main`.
- The code is tracked inside the parent `D:\Projects` monorepo, where the last study-hub commit is `3070d67`. That repo has no `study-hub` remote, so the deploy path (subtree push, or the Vercel CLI) needs confirming before shipping.
- Environment variables: `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET`.

## Risks
1. **The look is spread out.** globals.css plus inline styles in almost every page. A full restyle means touching many files, not just the tokens.
2. **Big JSON payloads.** Topic JSON is imported at build time, and some pages may ship large chunks of it. This needs a bundle check before and after.
3. **Emoji everywhere** (topic icons, tabs, CTAs) as decoration, and some are mojibake in places that were saved with the wrong encoding.
4. **Developer text on the public home page** ("Add your own files", `npm run dev`).
5. **Unclear deploy path** (see Deploy above). A wrong push could ship unreviewed work.
6. **No tests or CI checks** for content or components yet.

## Design direction: the Figma reference
The Figma community file is "Interactive Website: Figma UI Design Tutorial" by Dsingr. It is a plant-shop landing page, "Breath Natural". This revamp borrows only its visual language, not its content:
- A very dark green background, close to black, with soft green glows.
- Glass cards: translucent fill, a 1 px light border, large radius (about 24–32 px).
- Big white bold headings, small muted body text, small outlined pill buttons.
- Product-style cards in a grid, with a featured card overlapping the hero.

How that maps onto this code: a new dark-green token set in `:root` and the dark theme, `--radius` raised to about 24 px, `.panel` changed to a glass surface (backdrop-filter plus a translucent border), pill-shaped `.tut-btn`/`.badge`, and the hero rebuilt as a two-column layout with one featured "glass" card. This is Step 1 work.

## Baseline (recorded 2026-12-09, before Step 1)
| Measure | Before Step 1 | After Step 1 |
|---|---|---|
| `npm run build` (incl. content step, 556 static pages) | 64 s | 65 s |
| First-load JS, `/` | 109 kB | 109 kB |
| First-load JS, `/topics/[slug]` | 109 kB | 109 kB |
| First-load JS, `/topics/[slug]/tutorial/[n]` | 116 kB | 116 kB |
| First-load JS, `/topics/[slug]/interview` | 108 kB | 108 kB |
| Shared JS | 103 kB | 103 kB |

Lighthouse was not run: there is no Lighthouse CLI in this environment. Run it once on the Vercel preview to fill in performance and accessibility scores.
