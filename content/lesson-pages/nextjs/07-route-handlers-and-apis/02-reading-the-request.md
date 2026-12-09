---
id: nextjs-reading-the-request
topic: nextjs
part: route-handlers-and-apis
title: "Reading the request: query, body, params and cookies"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-route-handler-basics]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Inside a handler you can read the query string, the body, dynamic params and cookies.

**Example:** `GET /api/search?q=next` reads `q` from the URL.

## Key idea
Use `request.nextUrl.searchParams` (with `NextRequest`) for the query, `await request.json()` or `await request.formData()` for the body, and the second argument's `params` (a Promise) for dynamic segments.

## Worked example
| Request | Code | Value |
|---|---|---|
| `GET /api/search?q=next` | `request.nextUrl.searchParams.get('q')` | `'next'` |
| `POST` JSON `{"title":"Hi"}` | `await request.json()` | `{ title: 'Hi' }` |
| `GET /api/posts/7` | `(await params).id` | `'7'` |
| cookie `theme=dark` | `request.cookies.get('theme')?.value` | `'dark'` |

## Code
```typescript
// app/api/posts/[id]/route.ts
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;                                    // dynamic segment
  const fields = request.nextUrl.searchParams.get('fields');      // ?fields=title
  const post = await getPost(id);
  if (!post) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(fields === 'title' ? { title: post.title } : post);
}
```

## Trade-offs
Everything is standard Web APIs, so knowledge carries over to other runtimes. Validate every value; query strings and bodies are user input.

## Mistakes
- Reading the body twice; a request body can only be consumed once.
- Forgetting to await `params`.
- Returning 200 with an error message instead of a proper status code.

## Self-check
Q: How do you read `?page=2` in a Route Handler?
A: `request.nextUrl.searchParams.get('page')`, which returns the string `'2'`.
