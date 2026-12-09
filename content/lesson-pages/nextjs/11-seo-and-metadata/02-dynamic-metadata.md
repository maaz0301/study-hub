---
id: nextjs-dynamic-metadata
topic: nextjs
part: seo-and-metadata
title: "Dynamic metadata with generateMetadata"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-static-metadata, nextjs-dynamic-segments]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
When the title depends on data (a blog post's title), export an async `generateMetadata` function instead of a static object.

**Example:** `/blog/hello` gets the title "Hello world" from the database.

## Key idea
`generateMetadata({ params, searchParams }, parent)` returns metadata; `params` is a Promise. A segment cannot export both `metadata` and `generateMetadata`. Fetches it shares with the page can be deduped.

## Worked example
| URL | `await params` | Returned title |
|---|---|---|
| `/blog/hello` | `{ slug: 'hello' }` | `Hello world` |
| `/blog/missing` | `{ slug: 'missing' }` | call `notFound()` |

## Code
```typescript
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);       // same cached function as the page
  return { title: post.title, description: post.summary, alternates: { canonical: `/blog/${post.slug}` } };
}
```

## Trade-offs
Accurate titles and descriptions for every page. It runs before the page renders, so a slow data call delays the response; cache the shared data function.

## Mistakes
- Exporting both `metadata` and `generateMetadata` from the same file.
- Forgetting to await `params`.
- Fetching different data in the page and in `generateMetadata` for the same item.

## Self-check
Q: Why should `generateMetadata` and the page use the same data function?
A: So the result can be memoized or cached and the data is fetched once, not twice.
