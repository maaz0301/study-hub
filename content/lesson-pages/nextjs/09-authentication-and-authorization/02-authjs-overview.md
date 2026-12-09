---
id: nextjs-authjs-overview
topic: nextjs
part: authentication-and-authorization
title: "Auth.js (NextAuth) overview"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-sessions-vs-jwt]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Auth.js (formerly NextAuth) is a popular library that handles sign-in with providers like GitHub or Google, email links and passwords, and gives you a session in server code.

**Example:** add a GitHub provider and call `await auth()` in any Server Component to get the current user.

## Key idea
You configure providers once, mount its route handler, and use one `auth()` helper everywhere on the server. It manages cookies, OAuth redirects and CSRF protection for you.

## Worked example
| Piece | File | Purpose |
|---|---|---|
| config | `auth.ts` | providers, callbacks, session strategy |
| route handler | `app/api/auth/[...nextauth]/route.ts` | OAuth callbacks |
| read session | `await auth()` in server code | current user or null |
| sign in/out | `signIn()`, `signOut()` in Server Actions | start or end a session |

## Code
```typescript
// auth.ts (Auth.js v5 style; check the Auth.js docs for the version you install)
import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const { handlers, auth, signIn, signOut } = NextAuth({ providers: [GitHub] });

// app/api/auth/[...nextauth]/route.ts
// export const { GET, POST } = handlers;
```

## Trade-offs
Saves weeks of security-sensitive work. You accept its conventions and upgrade path; for very custom flows, a hand-written session (previous lesson) can be simpler.

## Mistakes
- Copying configuration from an older major version of the library.
- Using the session only in the UI and not in Server Actions.
- Committing OAuth client secrets instead of keeping them in environment variables.

## Self-check
Q: Where do OAuth providers send the user back after login?
A: To the Auth.js route handler (for example `/api/auth/callback/github`), which creates the session.
