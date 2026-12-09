---
id: nextjs-dynamic-segments
topic: nextjs
part: routing
title: "Dynamic segments: [id] and [...slug]"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-layouts]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Square brackets in a folder name make that part of the URL a variable. `[id]` matches one segment, `[...slug]` matches one or more, and `[[...slug]]` also matches none.

**Example:** `app/posts/[id]/page.tsx` serves `/posts/1`, `/posts/hello` and so on.

## Key idea
`params` is a Promise in Next.js 15 and 16. Await it in the page (or use React `use()` in a Client Component) to read the values.

## Worked example
| Folder | URL | `await params` |
|---|---|---|
| `[id]` | `/posts/42` | `{ id: '42' }` |
| `[...slug]` | `/docs/a/b` | `{ slug: ['a', 'b'] }` |
| `[...slug]` | `/docs` | no match (404) |
| `[[...slug]]` | `/docs` | `{ slug: undefined }` |

## Code
```typescript
// app/posts/[id]/page.tsx
import { notFound } from 'next/navigation';

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;          // must await: params is a Promise
  const post = await getPost(id);       // your data function
  if (!post) notFound();                // shows not-found.tsx with a 404
  return <h1>{post.title}</h1>;
}
```

## Trade-offs
One file serves unlimited URLs. Values arrive as strings, so you must validate and convert them (for example `Number(id)`), and missing records should call `notFound()`.

## Mistakes
- Reading `params.id` without awaiting; in Next.js 16 synchronous access is removed.
- Treating `id` as a number; route params are always strings (or string arrays).
- Using `[...slug]` when the bare `/docs` URL should also work; that needs `[[...slug]]`.

## Self-check
Q: What does `await params` give for `app/shop/[...path]/page.tsx` at `/shop/a/b/c`?
A: `{ path: ['a', 'b', 'c'] }`.
