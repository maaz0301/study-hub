---
id: nextjs-devnotes-public-pages
topic: nextjs
part: capstone-devnotes
title: "DevNotes: cached public pages"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-devnotes-plan, nextjs-generate-static-params]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
The home page and post pages are the same for every reader, so they are cached and prebuilt, then refreshed when an author publishes.

**Example:** `/blog/hello` is prerendered at build and refreshed when its tag `post-hello` is expired.

## Key idea
Cached data functions with `cacheTag`, `generateStaticParams` for popular posts, Markdown rendered on the server, and a `<Suspense>` hole for the live comment list.

## Worked example
| Event | Effect on `/blog/hello` |
|---|---|
| `next build` | prerendered from `getPost('hello')` |
| reader visits | served from cache instantly |
| author edits and saves | action calls `updateTag('post-hello')` |
| next visit | fresh page rendered and cached |

## Code
```typescript
// lib/posts.ts
import { cacheLife, cacheTag } from 'next/cache';

export async function getPost(slug: string) {
  'use cache';
  cacheLife('days');
  cacheTag('posts', `post-${slug}`);
  const post = await db.post.findUnique({ where: { slug, published: true } });
  return post && { ...post, html: await renderMarkdown(post.markdown) };   // render once, cache the HTML
}
```

## Trade-offs
Readers get static-speed pages and authors see their changes right away. Rendering Markdown inside the cached function means it happens once per change, not per view.

## Mistakes
- Rendering unpublished posts in public pages.
- Rendering Markdown to HTML without sanitising user content.
- Forgetting to tag the list (`posts`) as well as the single post.

## Self-check
Q: Why render the Markdown inside the cached function?
A: So the conversion runs once per change and every visitor gets the stored HTML.
