---
id: nextjs-proxy-limits-and-migration
topic: nextjs
part: proxy-formerly-middleware
title: "Proxy limits and migrating from middleware"
level: intermediate
tags: [nextjs]
languages: [bash]
prerequisites: [nextjs-what-is-proxy]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
The proxy should stay small and fast. Projects upgrading from Next.js 15 must rename `middleware.ts` to `proxy.ts` and the exported function to `proxy`.

**Example:** run the official codemod: `npx @next/codemod@canary middleware-to-proxy .`

## Key idea
Proxy runs on Node.js and cannot choose the Edge runtime. It is not supported with a static export (`output: 'export'`). Heavy logic belongs in pages, actions or handlers.

## Worked example
| Before (Next.js 15) | After (Next.js 16) |
|---|---|
| `middleware.ts` | `proxy.ts` |
| `export function middleware(req)` | `export function proxy(req)` |
| `export const runtime = 'edge'` | not allowed; runs on Node.js |
| `request.geo`, `request.ip` | removed; use your platform's helpers |

## Code
```bash
# rename the file and the function automatically
npx @next/codemod@canary middleware-to-proxy .
```

## Trade-offs
Node.js gives full library support in the proxy, but every matched request still pays its cost. Keep per-request work small: read cookies and headers, decide, return.

## Mistakes
- Leaving both `middleware.ts` and `proxy.ts` in the project.
- Doing slow network calls in the proxy for every page view.
- Expecting the proxy to run with `output: 'export'`, where there is no server.

## Self-check
Q: What two things change when migrating `middleware.ts` to Next.js 16?
A: The file name becomes `proxy.ts` and the exported function becomes `proxy`.
