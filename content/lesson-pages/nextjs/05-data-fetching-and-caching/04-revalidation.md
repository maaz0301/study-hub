---
id: nextjs-revalidation
topic: nextjs
part: data-fetching-and-caching
title: "Revalidating: revalidateTag, revalidatePath and updateTag"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-use-cache-directive]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Revalidation means telling Next.js that cached data is out of date. You can do it by tag, by path, or let the cache life expire.

**Example:** after saving a post, call `updateTag('posts')` so the next page view shows the new post.

## Key idea
`updateTag(tag)` (Server Actions only) expires the tag right away, so the user sees their own change. `revalidateTag(tag, profile)` marks it stale and refreshes in the background (stale-while-revalidate); it needs the second argument in Next.js 16. `revalidatePath(path)` does this for a route.

## Worked example
| Situation | Call | Effect |
|---|---|---|
| user saves their post and is redirected to it | `updateTag('posts')` | next read waits for fresh data |
| a webhook says the CMS changed | `revalidateTag('posts', 'max')` | stale copy served once, fresh copy fetched behind it |
| a whole page should refresh | `revalidatePath('/blog')` | that route is re-rendered next time |

## Code
```typescript
// app/posts/actions.ts
'use server';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const post = await db.post.create({ data: { title: String(formData.get('title')) } });
  updateTag('posts');                 // read-your-own-writes: expire now
  redirect(`/posts/${post.id}`);      // the new page shows the new post
}
```

## Trade-offs
Tags let you cache for a long time and still update instantly after edits. You must tag consistently: data that was not tagged cannot be expired by tag.

## Mistakes
- Calling `revalidateTag('posts')` with one argument; Next.js 16 deprecated that form and wants a profile such as `'max'`.
- Calling `updateTag` from a Route Handler; it is only allowed in Server Actions.
- Revalidating a path when only one piece of data changed, which throws away more cache than needed.

## Self-check
Q: When should you prefer `updateTag` over `revalidateTag`?
A: When the user who made the change must see it immediately, such as right after submitting a form in a Server Action.
