---
id: nextjs-og-images
topic: nextjs
part: seo-and-metadata
title: "Open Graph images"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-dynamic-metadata]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
An Open Graph image is the preview picture shown when a link is shared on social media or chat apps.

**Example:** `app/blog/[slug]/opengraph-image.tsx` generates a 1200 x 630 image with the post title.

## Key idea
Add an `opengraph-image` file to a segment: either a real image file (`.png`, `.jpg`) or a `.tsx` file that returns an `ImageResponse` from `next/og`. Next.js adds the meta tags for you.

## Worked example
| File | Result |
|---|---|
| `app/opengraph-image.png` | default image for the whole site |
| `app/blog/[slug]/opengraph-image.tsx` | generated per post |
| exports `alt`, `size`, `contentType` | used in the meta tags |

## Code
```typescript
// app/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'DevNotes post';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return new ImageResponse(<div style={{ fontSize: 64, padding: 80, background: '#07110b', color: '#6fdc94', width: '100%', height: '100%' }}>{post.title}</div>, size);
}
```

## Trade-offs
Every post gets a branded preview with no design work per post. Image generation supports a subset of CSS (flexbox, no grid), so keep the design simple.

## Mistakes
- Using CSS grid or unsupported properties in `ImageResponse`.
- Forgetting `metadataBase`, so the image URL is relative.
- Testing only in the browser; check with a social preview debugger.

## Self-check
Q: Do you need to add the `og:image` meta tag yourself when using `opengraph-image.tsx`?
A: No. Next.js adds the tags automatically for that segment.
