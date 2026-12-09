---
id: nextjs-generate-static-params
topic: nextjs
part: rendering-strategies
title: "Prerendering dynamic routes with generateStaticParams"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-dynamic-segments, nextjs-static-vs-dynamic]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
`generateStaticParams` tells Next.js which values of a dynamic segment to build ahead of time.

**Example:** for `app/blog/[slug]/page.tsx`, return the slugs of your published posts so each post is prerendered at build time.

## Key idea
It returns a list of params objects; each becomes a prebuilt page. Slugs not in the list can still be rendered on first request (or return 404 if you set `dynamicParams = false`).

## Worked example
| Build step | Value |
|---|---|
| `generateStaticParams()` returns | `[{ slug: 'hello' }, { slug: 'next-16' }]` |
| pages built | `/blog/hello`, `/blog/next-16` |
| request for `/blog/new-post` | rendered on demand, then cached |
| with `export const dynamicParams = false` | `/blog/new-post` returns 404 |

## Code
```typescript
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getPublishedPosts();         // runs at build time
  return posts.map((p) => ({ slug: p.slug }));     // one object per page to prebuild
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <article>{(await getPost(slug)).html}</article>;
}
```

## Trade-offs
Prebuilt pages are as fast as static files. Building thousands of pages slows builds; you can prebuild the most popular ones and let the rest render on demand.

## Mistakes
- Returning plain strings instead of objects keyed by the segment name.
- Returning numbers for a string param.
- Prebuilding every page of a huge catalogue and making builds take an hour.

## Self-check
Q: What happens to a slug that `generateStaticParams` did not return?
A: By default it renders on demand at the first request; with `dynamicParams = false` it returns 404.
