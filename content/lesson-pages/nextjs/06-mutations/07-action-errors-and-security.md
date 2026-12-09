---
id: nextjs-action-errors-and-security
topic: nextjs
part: mutations
title: "Errors and security in Server Actions"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-actions-basics]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Server Actions are reachable by direct POST requests, not just through your UI. Treat each one like a public API endpoint.

**Example:** a `deletePost(id)` action must check that the current user owns that post, or anyone could delete anything.

## Key idea
Inside every action: check authentication, check authorization for this specific record, validate input, and return safe error messages. The official docs say to verify auth inside every Server Function.

## Worked example
| Check | Example | If it fails |
|---|---|---|
| logged in? | `const user = await getUser()` | `redirect('/login')` |
| allowed on this record? | `post.authorId === user.id` | return `{ error: 'Not allowed' }` |
| valid input? | zod schema | return the validation message |
| unexpected error | DB down | log it, return a generic message |

## Code
```typescript
'use server';
import { updateTag } from 'next/cache';

export async function deletePost(id: number) {
  const user = await getCurrentUser();                       // 1. authenticated?
  if (!user) return { error: 'Please log in' };
  const post = await db.post.findUnique({ where: { id } });
  if (!post || post.authorId !== user.id) return { error: 'Not allowed' };  // 2. authorized?
  await db.post.delete({ where: { id } });
  updateTag('posts');
  return { ok: true };
}
```

## Trade-offs
These checks add a few lines per action but are the only real protection. Hiding a button in the UI is not security.

## Mistakes
- Checking permissions only in the page that shows the button.
- Trusting ids sent from the client without checking ownership.
- Returning `error.message` from database errors, which can leak internal details.

## Self-check
Q: Why is hiding the "Delete" button from non-owners not enough?
A: The action is a public POST endpoint; anyone can call it directly with any id, so the action itself must check ownership.
