---
id: nextjs-cors
topic: nextjs
part: route-handlers-and-apis
title: "CORS for Route Handlers"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-route-handler-basics]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Browsers block JavaScript on one site from reading responses from another site unless the server allows it with CORS headers.

**Example:** your mobile web app on `app.example.com` calls `api.example.com/api/posts`; the API must allow that origin.

## Key idea
Add `Access-Control-Allow-Origin` (and friends) to the response, and answer the browser's `OPTIONS` preflight. Allow specific origins, not `*`, when cookies are involved.

## Worked example
| Request | Needs |
|---|---|
| same-origin fetch | nothing |
| cross-origin GET, no credentials | `Access-Control-Allow-Origin` |
| cross-origin POST with JSON | preflight `OPTIONS` + allow headers and methods |
| with cookies | specific origin + `Access-Control-Allow-Credentials: true` |

## Code
```typescript
// app/api/posts/route.ts
const cors = {
  'Access-Control-Allow-Origin': 'https://app.example.com',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });   // preflight answer
}
export async function GET() {
  return Response.json(await getPosts(), { headers: cors });
}
```

## Trade-offs
Tight origin lists protect users. CORS only restricts browsers; it is not authentication, and server-to-server calls ignore it.

## Mistakes
- Using `*` together with credentials, which browsers reject.
- Forgetting the `OPTIONS` handler for preflighted requests.
- Treating CORS as security for the API; anyone can still call it with curl.

## Self-check
Q: Does CORS stop a script on another server from calling your API?
A: No. CORS is enforced by browsers only; servers and tools like curl ignore it.
