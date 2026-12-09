---
id: nextjs-webhooks
topic: nextjs
part: route-handlers-and-apis
title: "Receiving webhooks"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-reading-the-request, nextjs-revalidation]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A webhook is another service calling your endpoint when something happens, such as a payment succeeding or a CMS entry changing.

**Example:** a CMS POSTs to `/api/revalidate` when an editor publishes, and you expire the matching cache tag.

## Key idea
Verify the request is genuine (a signature or shared secret) using the raw body, respond quickly with 2xx, and do slow work afterwards or in a queue.

## Worked example
| Step | Code |
|---|---|
| read raw body | `await request.text()` |
| verify signature | compare HMAC of the body with the header |
| act | `revalidateTag('posts', 'max')` |
| reply | `200 { ok: true }` within a few seconds |

## Code
```typescript
// app/api/revalidate/route.ts
import { revalidateTag } from 'next/cache';

export async function POST(request: Request) {
  if (request.headers.get('x-webhook-secret') !== process.env.WEBHOOK_SECRET) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });   // reject strangers
  }
  const { tag } = await request.json();
  revalidateTag(tag, 'max');          // background refresh (updateTag is for Server Actions only)
  return Response.json({ ok: true });
}
```

## Trade-offs
Webhooks keep your app in sync without polling. They are public URLs, so verification is essential, and providers retry on failure, so handlers must be safe to run twice (idempotent).

## Mistakes
- Skipping signature or secret checks.
- Parsing JSON before verifying a signature that is computed over the raw body.
- Doing slow work before replying, so the provider times out and retries.

## Self-check
Q: Why must webhook handlers be idempotent?
A: Providers retry when they do not get a quick 2xx, so the same event can arrive more than once.
