---
id: nextjs-after-a-mutation
topic: nextjs
part: mutations
title: "After a mutation: revalidate, refresh and redirect"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-validation-with-zod, nextjs-revalidation]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
After changing data, make sure users see the change: expire cached data, refresh the current route, or send them to another page.

**Example:** after creating a post, expire the `posts` tag and redirect to the new post.

## Key idea
In a Server Action: `updateTag` for tagged cached data, `revalidatePath` for a whole route, `refresh()` to re-render the current page without touching caches, then `redirect` if the user should move.

## Worked example
| After the action | Call |
|---|---|
| the list of posts is cached under `posts` | `updateTag('posts')` |
| the profile page shows uncached data | `refresh()` |
| a whole section changed | `revalidatePath('/dashboard')` |
| go to the new item | `redirect('/posts/42')` last |

## Code
```typescript
'use server';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';

export async function publish(id: number) {
  await db.post.update({ where: { id }, data: { published: true } });
  updateTag('posts');              // cached lists update immediately
  redirect(`/posts/${id}`);        // must come last: it throws to stop the action
}
```

## Trade-offs
Being precise (one tag) keeps the rest of the cache warm. Revalidating a whole path is simpler but throws away more cached work.

## Mistakes
- Calling `redirect` before revalidating, so the revalidation never runs.
- Forgetting to revalidate at all, so the user sees old data after saving.
- Calling `updateTag` or `refresh` outside a Server Action; they are only allowed in actions.

## Self-check
Q: Why must `redirect()` be the last line of the action?
A: It throws to stop the action, so any code after it (like revalidation) would never run.
