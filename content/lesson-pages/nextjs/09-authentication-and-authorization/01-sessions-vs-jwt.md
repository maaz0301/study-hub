---
id: nextjs-sessions-vs-jwt
topic: nextjs
part: authentication-and-authorization
title: "Sessions vs JWTs in Next.js"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-components-default]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Authentication means knowing who the user is. The two common ways to remember a logged-in user are a database session (a random id in a cookie) and a JWT (signed user data in a cookie).

**Example:** after login you set an `httpOnly` cookie; every later request carries it.

## Key idea
Both live in an `httpOnly` cookie that JavaScript cannot read. A database session can be revoked instantly; a JWT is checked without a database call but stays valid until it expires.

## Worked example
| | Database session | JWT (stateless) |
|---|---|---|
| Cookie holds | random session id | signed payload (user id, expiry) |
| Check on each request | database lookup | verify signature |
| Log out everywhere | delete the session rows | hard: wait for expiry or keep a block list |
| Good for | most apps | high scale, simple needs |

## Code
```typescript
// app/login/actions.ts: set the session cookie after checking the password
'use server';
import { cookies } from 'next/headers';

export async function login(formData: FormData) {
  const user = await verifyPassword(formData.get('email'), formData.get('password'));
  if (!user) return { error: 'Wrong email or password' };
  const sessionId = await createSession(user.id);            // row in your sessions table
  (await cookies()).set('session', sessionId, {
    httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7,
  });
  return { error: null };
}
```

## Trade-offs
Database sessions are simple and easy to revoke but need a lookup per request. JWTs avoid that lookup but are harder to revoke and easy to bloat with too much data.

## Mistakes
- Storing tokens in `localStorage`, where any injected script can read them.
- Putting roles or personal data in a JWT and trusting them forever.
- Setting cookies from a Server Component; cookies can only be set in Server Actions and Route Handlers.

## Self-check
Q: Why use an `httpOnly` cookie for the session?
A: Browser JavaScript cannot read it, so a cross-site scripting bug cannot steal the session.
