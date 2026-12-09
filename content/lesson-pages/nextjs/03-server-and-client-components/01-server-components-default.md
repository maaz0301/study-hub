---
id: nextjs-server-components-default
topic: nextjs
part: server-and-client-components
title: "Server Components by default"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-file-based-routing]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
In the App Router, every component is a Server Component unless you say otherwise. It runs on the server, can be `async`, and sends only HTML and a small payload to the browser.

**Example:** a page can `await db.post.findMany()` directly, with no API route in between.

## Key idea
Server Components send no JavaScript for themselves to the browser, so they keep bundles small and can safely use secrets, databases and the file system.

## Worked example
| Task | Server Component | Client Component |
|---|---|---|
| Read the database | yes, directly | no, call a Server Action or API |
| Use an API key | yes, stays on the server | no, it would be exposed |
| `useState`, `onClick` | no | yes |
| Ships its own JS to the browser | no | yes |

## Code
```typescript
// app/posts/page.tsx: a Server Component (no directive needed)
import { db } from '@/lib/db';

export default async function PostsPage() {
  const posts = await db.post.findMany();     // runs on the server only
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

## Trade-offs
Faster first load and smaller bundles, but no interactivity: anything that needs state, effects or event handlers must be a Client Component.

## Mistakes
- Adding `'use client'` everywhere "to be safe", which sends far more JavaScript.
- Trying to use `useState` or `onClick` in a Server Component.
- Fetching your own Route Handler from a Server Component instead of calling the data function directly.

## Self-check
Q: Why is it safe to read `process.env.DATABASE_URL` in a Server Component?
A: The component only runs on the server and its code is not sent to the browser, so the secret never leaves the server.
