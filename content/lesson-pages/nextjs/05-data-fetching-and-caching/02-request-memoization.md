---
id: nextjs-request-memoization
topic: nextjs
part: data-fetching-and-caching
title: "Request memoization and React cache()"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-fetch-in-server-components]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
During one render, the same data may be needed in several components. Memoization means it is fetched once and reused for that request.

**Example:** the layout and the page both call `getUser()`; with `cache()` the database is queried once.

## Key idea
Wrap data functions with React `cache()` to dedupe them within a single request. Identical GET `fetch` calls in one render are also deduped. This is per request, not shared between users.

## Worked example
| Call during one request | Without `cache()` | With `cache()` |
|---|---|---|
| layout calls `getUser(7)` | DB query | DB query |
| page calls `getUser(7)` | DB query again | reused |
| sidebar calls `getUser(7)` | DB query again | reused |
| next request | starts fresh | starts fresh |

## Code
```typescript
// lib/user.ts
import { cache } from 'react';
import { db } from '@/lib/db';

export const getUser = cache(async (id: number) => {
  return db.user.findUnique({ where: { id } });   // runs once per request per id
});
```

## Trade-offs
You can call data functions wherever you need them instead of passing data down through props. It only lasts for one request, so it does not replace a real cache.

## Mistakes
- Expecting `cache()` to keep data between requests.
- Creating the cached function inside a component, which makes a new cache each render.
- Passing objects as arguments; cache keys compare arguments by identity, so use primitives.

## Self-check
Q: Does React `cache()` share results between two different users' requests?
A: No. It only dedupes calls within a single server request.
