---
id: nextjs-devnotes-comments
topic: nextjs
part: capstone-devnotes
title: "DevNotes: comments with Server Actions"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-devnotes-auth, nextjs-optimistic-updates]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Signed-in readers can comment on a post. The form calls a Server Action that validates the text, saves it and refreshes the comment list.

**Example:** a comment appears instantly (optimistic) and stays after the server saves it.

## Key idea
Validate with zod, check the session, write, then `updateTag` the comments tag. The comment list sits in a `<Suspense>` boundary so the cached post page stays static.

## Worked example
| Input | Action result |
|---|---|
| not signed in | `{ error: 'Please sign in to comment' }` |
| empty or 2,000 characters | `{ error: 'Comments are 1-1000 characters' }` |
| valid | saved, `updateTag('comments-hello')`, form resets |

## Code
```typescript
// app/(public)/blog/[slug]/actions.ts
'use server';
import { z } from 'zod';
import { updateTag } from 'next/cache';

const schema = z.object({ body: z.string().trim().min(1).max(1000), postId: z.coerce.number() });

export async function addComment(prev: { error: string | null }, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) return { error: 'Please sign in to comment' };
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: 'Comments are 1-1000 characters' };
  const post = await db.comment.create({ data: { ...parsed.data, authorId: Number(session.user.id) }, select: { post: { select: { slug: true } } } });
  updateTag(`comments-${post.post.slug}`);
  return { error: null };
}
```

## Trade-offs
No API layer and full type safety. Comments are user content, so render them as text (React escapes it) and add rate limiting for public sites.

## Mistakes
- Rendering comment text with `dangerouslySetInnerHTML`.
- Expiring the whole `posts` tag for every comment.
- No rate limit, so one script can flood the comments.

## Self-check
Q: Why put the comment list inside `<Suspense>` on a cached post page?
A: It changes often and may be per-user, so it streams as a dynamic hole while the post itself stays cached.
