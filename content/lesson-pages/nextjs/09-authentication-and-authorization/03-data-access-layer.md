---
id: nextjs-data-access-layer
topic: nextjs
part: authentication-and-authorization
title: "Checking auth where data is read: a data access layer"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-sessions-vs-jwt, nextjs-request-memoization]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Put every database read and write behind a small set of server functions that check the session first. Pages and actions call those functions instead of the database directly.

**Example:** `getMyInvoices()` checks the user, then returns only that user's invoices.

## Key idea
One `verifySession()` (wrapped in React `cache()`) plus data functions that call it make it hard to forget a check. Return only the fields the UI needs (a DTO), never whole rows.

## Diagram
```text
page / Server Action
      |
  data access layer:  verifySession() -> query with userId -> pick safe fields
      |
  database
```

## Worked example
| Call | Session | Result |
|---|---|---|
| `getMyInvoices()` | none | redirect to `/login` |
| `getMyInvoices()` | user 7 | invoices where `userId = 7`, only `id, total, date` |
| `getInvoice(99)` owned by user 3 | user 7 | `null` (not found, not "forbidden", to avoid leaking existence) |

## Code
```typescript
// lib/dal.ts
import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const verifySession = cache(async () => {
  const id = (await cookies()).get('session')?.value;
  const session = id ? await db.session.findUnique({ where: { id } }) : null;
  if (!session || session.expiresAt < new Date()) redirect('/login');
  return { userId: session.userId };
});

export async function getMyInvoices() {
  const { userId } = await verifySession();
  return db.invoice.findMany({ where: { userId }, select: { id: true, total: true, date: true } });
}
```

## Trade-offs
A little structure up front, but security checks live in one place and are easy to review. `cache()` keeps the session lookup to one per request.

## Mistakes
- Checking auth in the layout only; layouts do not re-run on every navigation.
- Querying the database directly in pages, bypassing the layer.
- Returning full user rows, including password hashes, to the UI.

## Self-check
Q: Why is checking auth in a layout not enough?
A: Layouts do not re-render on client navigation between their pages, and actions or handlers do not pass through them, so the check must be next to the data.
