---
id: nextjs-sitemap-and-robots
topic: nextjs
part: seo-and-metadata
title: "Sitemap and robots"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-static-metadata]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`app/sitemap.ts` lists your pages for search engines, and `app/robots.ts` tells crawlers what they may visit.

**Example:** the sitemap includes every published blog post with its last-changed date.

## Key idea
Default-export a function returning `MetadataRoute.Sitemap` or `MetadataRoute.Robots`. Next.js serves them at `/sitemap.xml` and `/robots.txt`.

## Worked example
| File | URL | Contains |
|---|---|---|
| `app/sitemap.ts` | `/sitemap.xml` | home, blog list, each post |
| `app/robots.ts` | `/robots.txt` | allow `/`, disallow `/dashboard`, link to the sitemap |

## Code
```typescript
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    { url: 'https://devnotes.example.com', lastModified: new Date() },
    ...posts.map((p) => ({ url: `https://devnotes.example.com/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
```

## Trade-offs
Generated from data, so it never goes out of date. Very large sites should split the sitemap into several files.

## Mistakes
- Listing private pages such as `/dashboard` in the sitemap.
- Using relative URLs; sitemap entries must be absolute.
- Blocking pages in robots.txt and expecting that to hide them from people; it is only a request to crawlers.

## Self-check
Q: Does `Disallow: /dashboard` in robots.txt protect the dashboard?
A: No. It only asks crawlers not to visit; real protection is authentication.
