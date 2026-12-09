---
id: nextjs-client-router-cache
topic: nextjs
part: data-fetching-and-caching
title: "The client router cache"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-link-and-navigation, nextjs-revalidation]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
The browser keeps recently visited and prefetched route segments in memory so going back or re-opening a link is instant.

**Example:** you open `/posts`, go to a post and press back; the list appears immediately without asking the server.

## Key idea
This cache lives in the browser and is separate from the server caches. After a mutation, Server Actions that call `updateTag`, `revalidatePath` or `refresh()` also update what the router shows; in client code `router.refresh()` re-fetches the current route.

## Worked example
| Action | Router cache |
|---|---|
| hover a `<Link>` | prefetches the route into the cache |
| click it | renders from the cache instantly |
| press back | layouts and the previous page reused |
| a Server Action calls `refresh()` | the current route is re-fetched |
| hard reload | cache cleared |

## Code
```typescript
'use client';
import { useRouter } from 'next/navigation';

export function RefreshButton() {
  const router = useRouter();
  return <button onClick={() => router.refresh()}>Refresh data</button>;  // re-fetch current route from the server
}
```

## Trade-offs
Navigation feels instant, but a page can show slightly old data until it is refreshed. Mutations through Server Actions handle this for you; changes made elsewhere may need `router.refresh()`.

## Mistakes
- Confusing the browser router cache with the server data cache.
- Mutating data with a plain `fetch` to an API and forgetting to refresh the route.
- Disabling prefetch everywhere to "fix" stale data instead of revalidating properly.

## Self-check
Q: Where does the router cache live: on the server or in the browser?
A: In the browser, in memory, for the current session.
