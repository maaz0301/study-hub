---
id: nextjs-pages-router-overview
topic: nextjs
part: pages-router-legacy
title: "The Pages Router at a glance"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-file-based-routing]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Before the App Router, Next.js apps used the `pages/` folder. Each file in `pages/` is a route, and data is loaded with special functions exported from the page.

**Example:** `pages/about.tsx` is `/about`; `pages/blog/[slug].tsx` is a dynamic post page.

## Key idea
Pages Router components run on the server and the client (no Server Components). Data loading happens in `getServerSideProps` or `getStaticProps`, which pass props to the page.

## Worked example
| Pages Router | App Router equivalent |
|---|---|
| `pages/index.tsx` | `app/page.tsx` |
| `pages/blog/[slug].tsx` | `app/blog/[slug]/page.tsx` |
| `pages/_app.tsx` | `app/layout.tsx` |
| `pages/api/hello.ts` | `app/api/hello/route.ts` |

## Code
```typescript
// pages/about.tsx (Pages Router)
export default function About() {
  return <h1>About us</h1>;    // a normal React component, also hydrated in the browser
}
```

## Trade-offs
Simple and well documented, and still supported. It lacks Server Components, streaming layouts and Server Actions, so new features land in the App Router.

## Mistakes
- Mixing Pages Router data functions into `app/` files.
- Creating the same route in both `pages/` and `app/`, which conflicts.
- Assuming a Pages Router tutorial applies to the App Router.

## Self-check
Q: Can `pages/` and `app/` exist in the same project?
A: Yes, they can coexist during a migration, as long as they do not define the same route.
