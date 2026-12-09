---
id: nextjs-migrating-to-app-router
topic: nextjs
part: pages-router-legacy
title: "Migrating from Pages to the App Router"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-getstaticprops-paths, nextjs-app-document-api-routes]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
You can migrate one route at a time: both routers work in the same project. Move a page to `app/`, convert its data function into server-side fetching, then delete the old file.

**Example:** move `/about` first (no data), then the blog, then the dashboard.

## Key idea
Start with the root layout (from `_app` and `_document`), then simple pages, then pages with data. Replace `next/router` with `next/navigation`, and data functions with async Server Components.

## Worked example
| Step | Change |
|---|---|
| 1 | create `app/layout.tsx` from `_app` + `_document` |
| 2 | move static pages; delete their `pages/` files |
| 3 | convert `getStaticProps` pages to cached data + `generateStaticParams` |
| 4 | convert `getServerSideProps` pages to dynamic Server Components |
| 5 | move API routes to `route.ts`; mutations to Server Actions |

## Code
```typescript
// Before: pages/blog/[slug].tsx with getStaticProps
// After:  app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);     // cached data function
  return <article><h1>{post.title}</h1></article>;
}
```

## Trade-offs
Gradual migration avoids a risky rewrite. During the transition you maintain two routing systems, and navigating between them does full page loads.

## Mistakes
- Trying to migrate everything at once.
- Leaving both versions of a route in place.
- Keeping `useRouter` from `next/router` in components that moved to `app/`.

## Self-check
Q: Why does navigating from a `pages/` route to an `app/` route do a full page load?
A: They are two separate routers; client-side navigation only works within one of them.
