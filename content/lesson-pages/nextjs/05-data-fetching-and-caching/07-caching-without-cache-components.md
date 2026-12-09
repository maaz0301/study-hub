---
id: nextjs-caching-without-cache-components
topic: nextjs
part: data-fetching-and-caching
title: "The older model: caching without Cache Components"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-fetch-in-server-components]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Many existing apps do not turn on `cacheComponents`. They control caching with `fetch` options and route segment config exports instead of `'use cache'`.

**Example:** `fetch(url, { next: { revalidate: 60 } })` caches a response for 60 seconds in that model.

## Key idea
In the older model you cache per fetch (`cache: 'force-cache'`, `next.revalidate`, `next.tags`) and per route (`export const revalidate = 60`, `export const dynamic = 'force-dynamic'`). Know it to read existing code.

## Worked example
| Older model | Cache Components model |
|---|---|
| `fetch(url, { cache: 'force-cache' })` | call it inside a `'use cache'` function |
| `next: { revalidate: 60 }` | `cacheLife(...)` |
| `next: { tags: ['posts'] }` | `cacheTag('posts')` |
| `export const dynamic = 'force-dynamic'` | read request data inside `<Suspense>` |
| `unstable_cache(fn)` | `'use cache'` (replaces it for most cases) |

## Code
```typescript
// app/posts/page.tsx (older model, cacheComponents off)
export const revalidate = 60;                       // the route may be up to 60 s stale

export default async function Posts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 60, tags: ['posts'] },      // cache this response, tag it
  });
  return <List posts={await res.json()} />;
}
```

## Trade-offs
The older model is spread across fetch calls and route exports, which makes it harder to see what is cached. It still works and is common in existing projects, so learn to read both.

## Mistakes
- Mixing the two models in one project without knowing which is on.
- Expecting fetch options to cache database calls; they only apply to `fetch`.
- Copying `export const dynamic` into a Cache Components project, where route segment configs like this are replaced by the new model.

## Self-check
Q: In the older model, how do you cache a single fetch for five minutes?
A: `fetch(url, { next: { revalidate: 300 } })`.
