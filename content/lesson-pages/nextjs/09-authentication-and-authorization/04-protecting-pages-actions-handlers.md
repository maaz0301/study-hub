---
id: nextjs-protecting-pages-actions-handlers
topic: nextjs
part: authentication-and-authorization
title: "Protecting pages, actions and route handlers"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-data-access-layer, nextjs-proxy-auth-gate]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Each kind of server entry point needs its own check: pages, Server Actions and Route Handlers can all be reached directly.

**Example:** the dashboard page, the `deletePost` action and `/api/posts` each verify the session.

## Key idea
Use the proxy for fast, optimistic redirects; use the data access layer inside every page, action and handler for the real check. Return 401 or 403 from APIs; redirect or show a message in pages.

## Worked example
| Entry point | How it is reached | Check |
|---|---|---|
| page | URL, link, prefetch | `await verifySession()` |
| Server Action | POST from any client | `await verifySession()` + ownership |
| Route Handler | any HTTP client | session or bearer token, return 401 |
| proxy | before all of them | cookie present? redirect early |

## Code
```typescript
// app/api/posts/route.ts: APIs return status codes instead of redirecting
export async function GET() {
  const user = await getSessionUser();                         // does not redirect
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  return Response.json(await db.post.findMany({ where: { authorId: user.id } }));
}
```

## Trade-offs
Checks in several places feel repetitive, but each entry point is independent. A shared helper keeps them short.

## Mistakes
- Protecting the page but not the action the page calls.
- Redirecting API clients to an HTML login page instead of returning 401.
- Relying on the proxy matcher, which may not cover every route.

## Self-check
Q: Which status code should an API return when there is no valid session?
A: 401 Unauthorized. Use 403 Forbidden when the user is logged in but not allowed.
