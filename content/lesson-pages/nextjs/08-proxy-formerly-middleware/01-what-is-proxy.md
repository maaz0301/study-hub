---
id: nextjs-what-is-proxy
topic: nextjs
part: proxy-formerly-middleware
title: "What proxy.ts does (formerly middleware)"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-redirects]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
`proxy.ts` at the project root runs before a request reaches a page or route. It can redirect, rewrite, change headers or let the request through. In Next.js 16 this file was renamed from `middleware.ts`.

**Example:** send visitors without a session cookie from `/dashboard` to `/login`.

## Key idea
Export a function named `proxy` (or a default export). It runs on the Node.js runtime by default in Next.js 16, and the `runtime` option is not allowed in this file.

## Diagram
```text
request -> proxy.ts -> (redirect | rewrite | add headers | next) -> page / route handler
```

## Worked example
| Request | Proxy decides | Result |
|---|---|---|
| `/dashboard`, no cookie | redirect | `307 -> /login` |
| `/dashboard`, has cookie | next | dashboard renders |
| `/_next/static/...` | not matched | served directly |

## Code
```typescript
// proxy.ts (project root, next to app/)
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!request.cookies.has('session')) {
    return NextResponse.redirect(new URL('/login', request.url));   // stop here
  }
  return NextResponse.next();                                       // continue to the page
}

export const config = { matcher: ['/dashboard/:path*'] };
```

## Trade-offs
Central rules for many routes in one place, before rendering starts. It runs on every matched request, so keep it fast and avoid database calls when possible.

## Mistakes
- Still naming the file `middleware.ts` in a Next.js 16 project; it is deprecated (a codemod renames it).
- Setting `export const runtime = 'edge'`; proxy does not allow the runtime option.
- Putting the file inside `app/` instead of the project root (or `src/`).

## Self-check
Q: What is the file called in Next.js 16, and what function does it export?
A: `proxy.ts`, exporting a function named `proxy` (or a default export).
