---
id: nextjs-use-cache-directive
topic: nextjs
part: data-fetching-and-caching
title: "Caching with 'use cache', cacheLife and cacheTag"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-request-memoization, nextjs-partial-prerendering]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
With Cache Components on, you mark functions, components or whole files with `'use cache'` to store their results and reuse them across requests.

**Example:** a `getPosts()` function with `'use cache'` runs once, then serves the stored result until it expires.

## Key idea
The cache key is built from the function and its arguments. `cacheLife()` sets how long it stays fresh (profiles like `'minutes'`, `'hours'`, `'days'`, `'max'`); `cacheTag()` labels it so you can expire it on demand.

## Worked example
| Time | Call | Result |
|---|---|---|
| 10:00 | `getPosts()` | runs the query, stores the result |
| 10:05 | `getPosts()` | served from cache |
| 10:20 | an editor publishes; action calls `updateTag('posts')` | entry expired |
| 10:21 | `getPosts()` | runs the query again |

## Code
```typescript
// lib/posts.ts (requires cacheComponents: true)
import { cacheLife, cacheTag } from 'next/cache';

export async function getPost(slug: string) {
  'use cache';                    // cache key: this function + slug
  cacheLife('days');              // fresh for a long time
  cacheTag('posts', `post-${slug}`); // expire all posts, or just this one
  return db.post.findUnique({ where: { slug } });
}
```

## Trade-offs
Explicit caching is easy to reason about and works for any data source, not just fetch. You must not read cookies or headers inside a cached function; pass the values in as arguments instead.

## Mistakes
- Calling `cookies()` inside a `'use cache'` function.
- Caching user-specific data without the user id in the arguments.
- Using the old `unstable_` prefixes; `cacheLife` and `cacheTag` are stable in Next.js 16.

## Self-check
Q: How does a `'use cache'` function get a different cache entry per post?
A: Its arguments are part of the cache key, so `getPost('a')` and `getPost('b')` are stored separately.
