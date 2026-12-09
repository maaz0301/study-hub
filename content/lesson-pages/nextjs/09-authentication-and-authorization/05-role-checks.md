---
id: nextjs-role-checks
topic: nextjs
part: authentication-and-authorization
title: "Role checks and authorization"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-protecting-pages-actions-handlers]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Authorization decides what a logged-in user may do. Roles (admin, editor, reader) and ownership rules answer that.

**Example:** only admins can open `/admin`, and only a post's author or an admin can edit it.

## Key idea
Write small permission functions (`canEditPost(user, post)`) and call them on the server before every protected read or write. The UI may hide buttons too, but only as a convenience.

## Worked example
| User | Action | `canEditPost` |
|---|---|---|
| author of post 5 | edit post 5 | true |
| editor (not author) | edit post 5 | false |
| admin | edit post 5 | true |
| logged out | edit post 5 | false (and redirect to login) |

## Code
```typescript
// lib/permissions.ts
type User = { id: number; role: 'admin' | 'editor' | 'reader' };
type Post = { authorId: number };

export function canEditPost(user: User | null, post: Post) {
  if (!user) return false;
  return user.role === 'admin' || post.authorId === user.id;    // admin or owner
}
// in the Server Action: if (!canEditPost(user, post)) return { error: 'Not allowed' };
```

## Trade-offs
Small, pure functions are easy to test and reuse in pages and actions. Complex apps may need a policy library, but start simple.

## Mistakes
- Checking roles only in the client to hide buttons.
- Reading the role from a value the client sent instead of from the session.
- Spreading role logic across many files with slightly different rules.

## Self-check
Q: Where must `canEditPost` be checked for the rule to be secure?
A: On the server, inside the action or handler that performs the edit.
