---
id: nextjs-fetch-in-server-components
topic: nextjs
part: data-fetching-and-caching
title: "Fetching data in Server Components"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-components-default]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
In a Server Component you fetch data with plain `await`: call `fetch`, an ORM or any async function directly.

**Example:** `const posts = await fetch('https://api.example.com/posts').then(r => r.json())` inside an async page.

## Key idea
`fetch` results are not cached by default in current Next.js. If you want caching, opt in (with `'use cache'` under Cache Components, or fetch options in the older model).

## Worked example
| Step | What happens |
|---|---|
| 1 | request for `/posts` arrives |
| 2 | `PostsPage` runs on the server and awaits `fetch` |
| 3 | the API responds; nothing is cached by default |
| 4 | HTML with the list is streamed to the browser |

## Code
```typescript
// app/posts/page.tsx
type Post = { id: number; title: string };

export default async function PostsPage() {
  const res = await fetch('https://api.example.com/posts');   // not cached by default
  if (!res.ok) throw new Error('Failed to load posts');       // shows error.tsx
  const posts: Post[] = await res.json();
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

## Trade-offs
Fetching on the server removes client loading spinners and hides API keys. Uncached fetches hit the API on every request, so add caching where the data allows it.

## Mistakes
- Assuming `fetch` is cached automatically, as in some Next.js 13/14 tutorials.
- Fetching your own `/api` route from a Server Component instead of calling the function directly.
- Ignoring `res.ok`, so a 500 from the API becomes a confusing JSON parse error.

## Self-check
Q: In Next.js 16, is a plain `fetch` in a Server Component cached?
A: No. Caching is opt-in.
