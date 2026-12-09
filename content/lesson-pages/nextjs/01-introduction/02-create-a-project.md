---
id: nextjs-create-a-project
topic: nextjs
part: introduction
title: "Create a project"
level: beginner
tags: [nextjs]
languages: [bash]
prerequisites: [nextjs-what-nextjs-adds]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Use `create-next-app` to start a new project. It needs Node.js 20.9 or newer.

**Example:** `npx create-next-app@latest my-app --yes` creates a ready-to-run app with the recommended defaults.

## Key idea
`--yes` accepts the defaults: TypeScript, Tailwind CSS, ESLint, the App Router, Turbopack and the `@/*` import alias. Without it, you answer a few questions instead.

## Worked example
| Step | Command | Result |
|---|---|---|
| 1 | `node -v` | must print 20.9 or higher |
| 2 | `npx create-next-app@latest my-app --yes` | creates `my-app/` |
| 3 | `cd my-app && npm run dev` | dev server on http://localhost:3000 |
| 4 | edit `app/page.tsx` | the page updates instantly |

## Code
```bash
# check Node, create the app with the recommended defaults, run it
node -v                                   # needs 20.9+
npx create-next-app@latest my-app --yes   # TypeScript, Tailwind, ESLint, App Router, Turbopack, @/* alias
cd my-app
npm run dev                               # http://localhost:3000
```

## Trade-offs
The defaults are what the docs and most examples assume, so they are the safest start. Use the interactive prompts if you need Biome instead of ESLint, a `src/` folder or no Tailwind.

## Mistakes
- Running it on Node 18: Next.js 16 needs Node 20.9 or newer.
- Copying an old command with `--experimental-app`; the App Router has been the default for years.
- Creating the app inside another project folder, so two `package.json` files fight over dependencies.

## Self-check
Q: Which bundler does `next dev` use by default in Next.js 16?
A: Turbopack. You can opt out with `next dev --webpack`.
