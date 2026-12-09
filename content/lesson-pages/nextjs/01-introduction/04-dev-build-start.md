---
id: nextjs-dev-build-start
topic: nextjs
part: introduction
title: "Dev, build and start"
level: beginner
tags: [nextjs]
languages: [json]
prerequisites: [nextjs-folder-tour]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
There are three main commands: `next dev` while you code, `next build` to make a production version, and `next start` to run that production version.

**Example:** `npm run build && npm run start` lets you test exactly what users will get.

## Key idea
Dev mode compiles on demand and shows errors in the browser; production is pre-built, optimised and much faster. Always test performance and caching on a production build.

## Worked example
| Command | When | What it does |
|---|---|---|
| `next dev` | while coding | fast refresh, detailed errors |
| `next build` | before deploying | compiles, prerenders static pages, prints a route summary |
| `next start` | to run the build | serves the `.next` output on port 3000 |
| `eslint` | before committing | lint (`next lint` was removed in Next.js 16) |

## Code
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

## Trade-offs
Dev mode is slower per request and does not reflect production caching, but gives the best error messages. The build is slower to create but is what you deploy.

## Mistakes
- Measuring speed in `next dev` and concluding the app is slow.
- Expecting `next build` to lint your code; since Next.js 16 it no longer does.
- Running `next start` without building first, which fails because there is no production output.

## Self-check
Q: Why can caching behave differently in `next dev` and `next start`?
A: Dev mode re-renders on every request to show your latest code; the production build prerenders and caches according to your settings.
