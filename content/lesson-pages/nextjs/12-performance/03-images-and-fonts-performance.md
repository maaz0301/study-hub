---
id: nextjs-images-and-fonts-performance
topic: nextjs
part: performance
title: "Image and font performance"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-next-image, nextjs-next-font]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Images and fonts are often the biggest things on a page. Size them correctly, load the main image early and everything else lazily.

**Example:** the hero image loads with high priority; gallery images below the fold load lazily.

## Key idea
Give `sizes` to responsive images so the browser downloads the right width, give the largest above-the-fold image high fetch priority, and self-host fonts with `next/font` using few weights.

## Worked example
| Item | Setting | Effect |
|---|---|---|
| hero image | `fetchPriority="high"` | improves Largest Contentful Paint |
| grid images | `sizes="(min-width: 768px) 33vw, 100vw"` | smaller files on phones |
| below-the-fold images | default lazy loading | not loaded until near the viewport |
| fonts | one variable font, `latin` subset | fewer bytes |

## Code
```typescript
// The main image of the page: load it first
<Image
  src="/hero.jpg" alt="Developers at a whiteboard"
  width={1600} height={900}
  sizes="100vw"
  fetchPriority="high"      // the browser fetches it before other images
/>
```

## Trade-offs
These changes are small and often give the biggest speed gains. Marking too many images as high priority cancels the benefit.

## Mistakes
- Missing `sizes` on `fill` or responsive images, so phones download desktop-sized files.
- Giving every image high priority.
- Loading five font weights and two families for one page.

## Self-check
Q: Why does `sizes` matter for responsive images?
A: It tells the browser how wide the image will be on screen, so it picks a smaller file on small screens.
