---
id: nextjs-next-image
topic: nextjs
part: styling-and-ui
title: "Images with next/image"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-folder-tour]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
The `<Image>` component serves resized, modern-format images and reserves their space so the page does not jump.

**Example:** `<Image src="/hero.jpg" alt="Team at work" width={1200} height={600} />`.

## Key idea
`src`, `alt`, `width` and `height` are required, unless the image is statically imported (size known) or uses `fill`. Remote images must be allowed in `images.remotePatterns` in `next.config.ts`.

## Worked example
| Image | What you write |
|---|---|
| local import `import hero from './hero.jpg'` | `<Image src={hero} alt="..." />` (size from the file) |
| file in `public/` | `<Image src="/hero.jpg" alt="..." width={1200} height={600} />` |
| remote URL | add the host to `remotePatterns`, give width and height |
| fill a box | parent `position: relative`, `<Image fill sizes="100vw" ... />` |

## Code
```typescript
// next.config.ts: allow images from your CMS
import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.example-cms.com', pathname: '/uploads/**' }],
  },
};
export default config;
```

## Trade-offs
Automatic resizing and lazy loading save bandwidth. Optimization uses server resources (or your host's image service), and every remote host must be listed.

## Mistakes
- Using the deprecated `images.domains` instead of `remotePatterns`.
- Leaving `alt` empty on meaningful images.
- Using `fill` without a positioned parent or a `sizes` value.

## Self-check
Q: Why does `<Image>` need `width` and `height` for a remote image?
A: So it can reserve the right space before the image loads (no layout shift) and pick sizes; it cannot read a remote file's size at build time.
