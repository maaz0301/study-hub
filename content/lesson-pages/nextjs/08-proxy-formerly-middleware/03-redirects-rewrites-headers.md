---
id: nextjs-redirects-rewrites-headers
topic: nextjs
part: proxy-formerly-middleware
title: "Redirects, rewrites and headers in the proxy"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-proxy-matcher]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
The proxy can send the user to another URL (redirect), serve a different page while keeping the URL (rewrite), or add headers to the request or response.

**Example:** rewrite `/docs` to `/docs/v2` without changing the address bar.

## Key idea
`NextResponse.redirect(url)` changes the URL in the browser; `NextResponse.rewrite(url)` keeps it and renders another route; `NextResponse.next()` continues, optionally with modified headers.

## Worked example
| Call | Address bar | What renders |
|---|---|---|
| `NextResponse.redirect(new URL('/login', req.url))` | `/login` | login page |
| `NextResponse.rewrite(new URL('/docs/v2', req.url))` | `/docs` | v2 docs |
| `NextResponse.next()` + header | unchanged | normal page, header added |

## Code
```typescript
// proxy.ts
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/docs') {
    return NextResponse.rewrite(new URL('/docs/v2', request.url));   // same URL, other content
  }
  const res = NextResponse.next();
  res.headers.set('x-request-path', request.nextUrl.pathname);       // add a response header
  return res;
}
```

## Trade-offs
Rewrites allow clean URLs and gradual migrations. Too many rules in the proxy become hard to follow; fixed rules are clearer in `next.config.ts`.

## Mistakes
- Passing a relative string to `redirect`/`rewrite`; they need an absolute `URL` built from `request.url`.
- Creating redirect loops (proxy redirects `/login` to itself).
- Using rewrites to hide pages from unauthorised users; check auth in the page too.

## Self-check
Q: What is the difference between a redirect and a rewrite?
A: A redirect changes the URL in the browser; a rewrite keeps the URL and serves a different route.
