---
id: nextjs-static-vs-dynamic
topic: nextjs
part: rendering-strategies
title: "Static vs dynamic rendering: what makes a route dynamic"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-csr-ssr-ssg-isr]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A route becomes dynamic when it needs something that only exists at request time, such as cookies, headers or search params.

**Example:** calling `await cookies()` to read the session makes that page render on every request.

## Key idea
Request-time APIs (`cookies()`, `headers()`, `searchParams`, `connection()`) and uncached data make rendering dynamic. `next build` prints which routes are static and which are dynamic.

## Worked example
| The page uses | Result |
|---|---|
| only props and constants | static |
| `await cookies()` or `await headers()` | dynamic |
| `searchParams` | dynamic |
| `await connection()` | dynamic (an explicit "wait for a request") |
| `fetch` without caching | dynamic data |
| a `'use cache'` function | cached, can be part of the static shell |

## Code
```typescript
// app/dashboard/page.tsx: dynamic because it reads cookies
import { cookies } from 'next/headers';

export default async function Dashboard() {
  const theme = (await cookies()).get('theme')?.value ?? 'dark';  // async in Next.js 15+
  return <main data-theme={theme}>Welcome back</main>;
}
```

## Trade-offs
Dynamic pages are always correct for the current user but cost a server render per request. Keep request-time reads in the smallest component possible so the rest can stay static.

## Mistakes
- Reading `cookies()` in the root layout, which makes every page dynamic.
- Calling `cookies()` without `await`; synchronous access was removed in Next.js 16.
- Not checking the route summary that `next build` prints.

## Self-check
Q: Why does reading `searchParams` make a page dynamic?
A: The query string is only known when a request arrives, so the page cannot be fully built ahead of time.
