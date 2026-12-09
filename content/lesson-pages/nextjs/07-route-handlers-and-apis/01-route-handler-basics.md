---
id: nextjs-route-handler-basics
topic: nextjs
part: route-handlers-and-apis
title: "route.ts with GET and POST"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-file-based-routing]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A `route.ts` file creates an HTTP endpoint instead of a page. Export functions named after HTTP methods.

**Example:** `app/api/health/route.ts` with a `GET` function answers `GET /api/health`.

## Key idea
Supported exports are `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` and `OPTIONS`. They use the standard Web `Request` and `Response` objects. A folder cannot have both `page.tsx` and `route.ts`.

## Worked example
| Request | Handler | Response |
|---|---|---|
| `GET /api/health` | `GET()` | `200 {"ok":true}` |
| `POST /api/health` | no `POST` export | `405 Method Not Allowed` |
| `OPTIONS /api/health` | auto-implemented | allowed methods |

## Code
```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ ok: true, time: new Date().toISOString() });
}

export async function POST(request: Request) {
  const body = await request.json();            // read the JSON body
  return Response.json({ received: body }, { status: 201 });
}
```

## Trade-offs
Route Handlers are ideal for webhooks, public APIs and non-HTML responses. For your own forms, Server Actions need less code.

## Mistakes
- Putting `route.ts` and `page.tsx` in the same folder.
- Using a default export; handlers must be named after the method.
- Expecting GET handlers to be cached by default; since Next.js 15 they are dynamic by default.

## Self-check
Q: What happens if a client sends `DELETE` to a route that only exports `GET`?
A: Next.js answers 405 Method Not Allowed.
