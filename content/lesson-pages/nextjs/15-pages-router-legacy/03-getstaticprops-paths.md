---
id: nextjs-getstaticprops-paths
topic: nextjs
part: pages-router-legacy
title: "getStaticProps and getStaticPaths"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-getserversideprops]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
`getStaticProps` loads data at build time. `getStaticPaths` lists which dynamic pages to build. Adding `revalidate` refreshes them in the background (ISR).

**Example:** build all blog posts at deploy time and refresh each one at most every 60 seconds.

## Key idea
`getStaticPaths` returns `paths` and a `fallback` setting; `getStaticProps` returns `props` and optional `revalidate`. App Router equivalents are `generateStaticParams` and cached data.

## Worked example
| Pages Router | App Router |
|---|---|
| `getStaticPaths` → `paths` | `generateStaticParams` |
| `fallback: 'blocking'` | dynamic params rendered on demand (default) |
| `fallback: false` | `export const dynamicParams = false` |
| `revalidate: 60` in `getStaticProps` | `cacheLife` (or `revalidate` in the older model) |

## Code
```typescript
// pages/blog/[slug].tsx
export async function getStaticPaths() {
  const posts = await getPublishedPosts();
  return { paths: posts.map((p) => ({ params: { slug: p.slug } })), fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) return { notFound: true };
  return { props: { post }, revalidate: 60 };    // ISR: refresh at most every 60 s
}
```

## Trade-offs
Static speed with periodic freshness. Logic is split across two functions and the page, which the App Router simplifies.

## Mistakes
- Using `fallback: true` without handling the loading state in the page.
- Forgetting `notFound: true` for missing items.
- Expecting `revalidate` to refresh exactly every N seconds; it refreshes on the next request after N seconds.

## Self-check
Q: What does `fallback: false` do?
A: Any path not returned by `getStaticPaths` gives a 404.
