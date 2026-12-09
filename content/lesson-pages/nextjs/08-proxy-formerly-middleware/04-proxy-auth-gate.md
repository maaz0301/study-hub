---
id: nextjs-proxy-auth-gate
topic: nextjs
part: proxy-formerly-middleware
title: "Auth gates in the proxy (optimistic checks)"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-redirects-rewrites-headers]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
The proxy is a good place for a quick "is there a session cookie?" check that redirects logged-out users early.

**Example:** no `session` cookie on `/dashboard` means redirect to `/login?next=/dashboard`.

## Key idea
Treat the proxy check as optimistic: it only looks at the cookie. The real authorization check must still happen where the data is read or changed (pages, Server Actions, Route Handlers).

## Worked example
| Request | Proxy | Page / action |
|---|---|---|
| no cookie | redirect to login | never runs |
| forged or expired cookie | lets it through | verifies session: rejects |
| valid session, wrong role | lets it through | checks role: shows 403 |
| valid session, right role | lets it through | renders |

## Code
```typescript
// proxy.ts
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!request.cookies.get('session')?.value) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', request.nextUrl.pathname);   // come back after login
    return NextResponse.redirect(login);
  }
  return NextResponse.next();   // real verification happens in the page/action
}
export const config = { matcher: ['/dashboard/:path*'] };
```

## Trade-offs
Early redirects save rendering work and feel fast. Relying only on the proxy is unsafe: requests can reach Server Actions and Route Handlers in ways a matcher may miss.

## Mistakes
- Treating the proxy as the only security check.
- Calling the database on every request in the proxy, which slows every page.
- Redirecting without remembering where the user wanted to go.

## Self-check
Q: Why is a cookie check in the proxy not enough to protect data?
A: It only checks that a cookie exists; the cookie could be expired or forged, and some requests may not pass through that matcher, so the data access itself must verify the session.
