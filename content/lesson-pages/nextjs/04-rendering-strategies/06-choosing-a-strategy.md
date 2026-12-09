---
id: nextjs-choosing-a-strategy
topic: nextjs
part: rendering-strategies
title: "Choosing a strategy per page"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-partial-prerendering]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Decide page by page, and even component by component, how fresh the data must be and whether it depends on the user.

**Example:** a news homepage can be cached for a minute, while the "saved articles" box is per-user and dynamic.

## Key idea
Ask two questions: does it depend on who is asking (then it is dynamic), and how stale may it be (that sets the cache life). Push dynamic parts down into small Suspense-wrapped components.

## Worked example
| Question | Answer | Choice |
|---|---|---|
| Same for every user? | yes | cache it |
| How stale may it be? | 1 hour | `cacheLife('hours')` |
| Must update right after an edit? | yes | tag it and call `updateTag` in the Server Action |
| Depends on the user? | yes | read cookies inside `<Suspense>` |

## Code
```typescript
// lib/posts.ts: cached data with a cache life and a tag
import { cacheLife, cacheTag } from 'next/cache';

export async function getPosts() {
  'use cache';
  cacheLife('hours');        // may be up to about an hour stale
  cacheTag('posts');         // lets a Server Action refresh it on demand
  return db.post.findMany({ orderBy: { createdAt: 'desc' } });
}
```

## Trade-offs
Caching more makes pages fast and cheap but risks stale data; caching less is always fresh but slower and more expensive. Tags give you both: long cache lives plus instant refresh after edits.

## Mistakes
- Choosing one strategy for the whole app.
- Caching user-specific data under a shared key, which can show one user's data to another.
- Using very short cache lives instead of tag-based revalidation.

## Self-check
Q: Why must per-user data never go inside a shared cache entry?
A: The cached result would be served to other users, leaking one person's data to everyone.
