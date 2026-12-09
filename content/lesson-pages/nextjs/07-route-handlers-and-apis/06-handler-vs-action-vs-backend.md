---
id: nextjs-handler-vs-action-vs-backend
topic: nextjs
part: route-handlers-and-apis
title: "Route Handler, Server Action or separate backend?"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-route-handler-basics, nextjs-server-actions-basics]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
There are three places to put server logic. Choose by who calls it.

**Example:** your own form uses a Server Action; a mobile app or webhook uses a Route Handler; heavy jobs shared by many apps may live in a separate backend.

## Key idea
Server Actions are for your own UI's mutations. Route Handlers are for HTTP APIs that others call. A separate backend is for long-running work, other languages or many clients.

## Worked example
| Caller or need | Best fit |
|---|---|
| a form in this Next.js app | Server Action |
| reading data for a page | Server Component (no endpoint at all) |
| mobile app, partner, webhook | Route Handler |
| video encoding, queues, cron | separate worker or backend |

## Code
```typescript
// The same "create post" exposed two ways
// 1. for your own form:   app/posts/actions.ts      ('use server' function)
// 2. for a mobile client: app/api/posts/route.ts
export async function POST(request: Request) {
  const user = await authFromBearer(request);            // API callers send a token
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  return Response.json(await createPostFor(user, await request.json()), { status: 201 });
}
```

## Trade-offs
Keeping the logic in a shared function (`createPostFor`) and exposing it through both an action and a handler avoids duplication. A separate backend adds deployment work but scales independently.

## Mistakes
- Creating an API route just to call it from your own Server Component.
- Using Server Actions as a public API for third parties; their URLs and format are internal.
- Running hour-long jobs inside a request handler.

## Self-check
Q: A partner company needs to create orders in your system. Server Action or Route Handler?
A: A Route Handler: it is a stable, documented HTTP endpoint, while Server Actions are internal to your UI.
