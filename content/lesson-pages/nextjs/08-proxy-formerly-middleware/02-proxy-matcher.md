---
id: nextjs-proxy-matcher
topic: nextjs
part: proxy-formerly-middleware
title: "Choosing which requests run the proxy (matcher)"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-what-is-proxy]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
By default the proxy runs for every request, including images and scripts. The `matcher` in `config` limits it to the paths you care about.

**Example:** `matcher: ['/dashboard/:path*', '/account/:path*']` runs it only for those sections.

## Key idea
`matcher` accepts a path string, an array, a pattern such as `'/((?!api|_next/static|_next/image|favicon.ico).*)'`, or objects with `source`, `has` and `missing` conditions.

## Worked example
| Matcher | `/dashboard/a` | `/_next/static/x.js` | `/api/posts` |
|---|---|---|---|
| none | runs | runs | runs |
| `['/dashboard/:path*']` | runs | skipped | skipped |
| `'/((?!api|_next/static|_next/image).*)'` | runs | skipped | skipped |

## Code
```typescript
// proxy.ts: run for all pages except API routes, static files and images
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

## Trade-offs
A tight matcher saves work on every asset request. Matchers are read at build time, so they must be constant values, not computed at runtime.

## Mistakes
- Forgetting a matcher, so the proxy runs for every image and script.
- Building the matcher from variables; it must be a static value.
- Excluding `/api` but then expecting the proxy to protect API routes.

## Self-check
Q: Why should the matcher usually exclude `_next/static`?
A: Those are build assets; running the proxy for each one only adds latency.
