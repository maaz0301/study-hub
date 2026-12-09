---
id: nextjs-devnotes-auth
topic: nextjs
part: capstone-devnotes
title: "DevNotes: sign-in and the data access layer"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-devnotes-plan, nextjs-authjs-overview]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Authors sign in with GitHub through Auth.js. All dashboard data comes from a data access layer that checks the session.

**Example:** `getMyDrafts()` returns only drafts where `authorId` is the signed-in user.

## Key idea
The proxy redirects logged-out users away from `/dashboard` (fast), and the data access layer verifies the session on every read and write (secure).

## Worked example
| Request | Proxy | DAL | Result |
|---|---|---|---|
| `/dashboard`, no cookie | redirect | | login page |
| `/dashboard`, valid session | next | `verifySession()` ok | drafts list |
| `createPost` action, no session | not involved | throws/redirects | rejected |

## Code
```typescript
// lib/dal.ts
import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

export const requireAuthor = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  return { userId: Number(session.user.id) };
});

export async function getMyDrafts() {
  const { userId } = await requireAuthor();
  return db.post.findMany({ where: { authorId: userId, published: false }, select: { id: true, title: true, updatedAt: true } });
}
```

## Trade-offs
Two layers: a quick redirect and a real check. Slightly more code, but nothing private depends on the UI being honest.

## Mistakes
- Protecting `/dashboard` in the proxy only.
- Reading the author id from the form instead of the session.
- Selecting full rows instead of the fields the page shows.

## Self-check
Q: Where does DevNotes do its real permission check?
A: In the data access layer functions that every page and action calls.
