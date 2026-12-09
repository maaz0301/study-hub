---
id: nextjs-what-nextjs-adds
topic: nextjs
part: introduction
title: "What Next.js adds to React"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: []
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
React is a library for building user interfaces from components. Next.js is a framework built on React that also gives you routing, server rendering, data fetching, caching, API endpoints and a production build.

**Example:** with React alone you choose a router, a bundler and a server; with Next.js, a file at `app/about/page.tsx` is already the `/about` page.

## Key idea
A library is code you call; a framework calls your code. Next.js decides how files become pages and where code runs (server or browser), so you write components and it handles the rest.

## Diagram
```text
React alone:   your code -> pick router + bundler + server + data layer
Next.js:       app/ folder -> routes, server rendering, caching, API, build
```

## Worked example
| You need | React alone | Next.js |
|---|---|---|
| Pages and URLs | add a router library | folders in `app/` |
| HTML on first load | render in the browser | rendered on the server |
| An API endpoint | separate Express server | `app/api/.../route.ts` |
| Production build | configure a bundler | `next build` (Turbopack) |

## Code
```typescript
// app/page.tsx: this file IS the home page "/"
export default function Home() {
  return <h1>Hello from the server</h1>; // rendered to HTML on the server
}
```

## Trade-offs
You get many decisions made for you and fast pages by default. In return you follow its conventions (file names, folders, server/client rules), and upgrades sometimes change those conventions.

## Mistakes
- Calling Next.js "just React": interviewers want to hear about routing, server rendering and caching.
- Assuming every component runs in the browser; in the App Router components run on the server by default.
- Learning from old tutorials that use `pages/` and `getServerSideProps` as if they were the current way.

## Self-check
Q: Is Next.js a library or a framework, and why?
A: A framework: it owns the structure (routing, rendering, build) and calls your components, while React is the UI library inside it.
