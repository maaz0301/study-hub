---
id: nextjs-partial-prerendering
topic: nextjs
part: rendering-strategies
title: "Partial Prerendering with Cache Components"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-streaming-with-suspense]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Partial Prerendering (PPR) builds a static shell of the page ahead of time and streams only the dynamic holes per request. In Next.js 16 it is part of the `cacheComponents` setting, not a separate experiment.

**Example:** a product page's layout and description are static; the "in your cart" badge is a dynamic hole.

## Key idea
With `cacheComponents: true`, anything not cached and not request-specific is prerendered into the shell. Uncached or request-time data must sit inside a `<Suspense>` boundary, which becomes a streamed hole.

## Diagram
```text
+----------------------------------+
| static shell (prerendered, CDN)  |
|   +----------------------------+ |
|   | <Suspense> dynamic hole    | |  <- streamed per request
|   +----------------------------+ |
+----------------------------------+
```

## Worked example
| Part of the page | Marked how | Ends up |
|---|---|---|
| layout, nav, footer | plain components | static shell |
| product description | `'use cache'` data | static shell (refreshed by its cache life) |
| user's cart count | reads `cookies()` inside `<Suspense>` | streamed hole |
| cart count without `<Suspense>` | uncached outside Suspense | build error asking you to add a boundary |

## Code
```typescript
// next.config.ts: turn on Cache Components (includes Partial Prerendering)
import type { NextConfig } from 'next';

const config: NextConfig = {
  cacheComponents: true,
};
export default config;
```

## Trade-offs
You get static speed and per-user data on the same page. It asks you to be explicit about what is cached and where the dynamic holes are, and older `experimental.ppr` settings were removed in Next.js 16.

## Mistakes
- Looking for `experimental.ppr`; it was removed in favour of `cacheComponents`.
- Reading cookies outside a Suspense boundary and being surprised by the build error.
- Making the whole page one big hole, which loses the benefit of the static shell.

## Self-check
Q: Under Cache Components, what must surround a component that reads `cookies()`?
A: A `<Suspense>` boundary, so it becomes a dynamic hole streamed after the static shell.
