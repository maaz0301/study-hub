---
id: nextjs-measure-and-analyze
topic: nextjs
part: performance
title: "Measuring: build output, bundle analysis and caching headers"
level: intermediate
tags: [nextjs]
languages: [bash]
prerequisites: [nextjs-dev-build-start]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Measure before optimising. `next build` prints each route and whether it is static or dynamic; a bundle analyser shows which packages are large; response headers show what is cached.

**Example:** you notice a date library adds 70 kB to every page and replace it with `Intl.DateTimeFormat`.

## Key idea
Check three things: the route summary from `next build`, bundle contents for large client dependencies, and real-user Web Vitals. Optimise what the numbers point to.

## Worked example
| Tool | Answers |
|---|---|
| `next build` output | which routes are static or dynamic |
| bundle analyser | which packages make client bundles big |
| browser DevTools Network | caching headers, sizes, waterfalls |
| `useReportWebVitals` | how real users experience it |

## Code
```bash
# production build and run locally, then test with Lighthouse or DevTools
npm run build      # read the route summary it prints
npm run start
```

## Trade-offs
Measuring takes time but avoids wasted effort. Lab tools (Lighthouse) are repeatable; real-user data is what actually matters.

## Mistakes
- Optimising in dev mode.
- Moving everything to the server without checking where the bytes actually come from.
- Ignoring the route summary and shipping dynamic pages by accident.

## Self-check
Q: Why measure on `next start` rather than `next dev`?
A: Dev mode is unoptimised and re-renders everything; only the production build shows real sizes and caching.
