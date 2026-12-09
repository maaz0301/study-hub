---
id: nextjs-avoid-client-waterfalls
topic: nextjs
part: performance
title: "Avoiding client-side waterfalls"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-parallel-vs-sequential]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A client waterfall happens when the browser loads JavaScript, then fetches data, then renders a child that fetches more data, each step waiting for the last.

**Example:** a profile component fetches the user in `useEffect`, then its child fetches the user's posts in another `useEffect`.

## Key idea
Fetch on the server in Server Components (in parallel where possible) and pass data down, or stream it with Suspense. Keep `useEffect` fetching for data that truly changes in the browser.

## Diagram
```text
client waterfall:  [JS] -> [fetch user] -> [render] -> [fetch posts] -> [render]
server fetch:      [server: user + posts in parallel] -> [HTML with data]
```

## Worked example
| Approach | Round trips before content |
|---|---|
| `useEffect` in parent, then child | JS + 2 fetches, one after the other |
| Server Component with `Promise.all` | 0 extra from the browser |
| Server Component + Suspense for slow part | page at once, slow part streamed |

## Code
```typescript
// app/profile/[id]/page.tsx: fetch both on the server, in parallel
export default async function Profile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [user, posts] = await Promise.all([getUser(id), getPostsByUser(id)]);
  return <><h1>{user.name}</h1><PostList posts={posts} /></>;
}
```

## Trade-offs
Server fetching removes loading spinners and round trips. Highly interactive data (live search as you type) still belongs in the client.

## Mistakes
- Porting a React SPA to Next.js and keeping every `useEffect` fetch.
- Fetching the same data in parent and child.
- Waiting for all data before showing anything instead of streaming slow parts.

## Self-check
Q: What is the usual fix for a `useEffect` fetch chain in an App Router page?
A: Move the fetches into Server Components, run independent ones in parallel, and pass the data down as props.
