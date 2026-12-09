---
id: nextjs-what-runs-where
topic: nextjs
part: server-and-client-components
title: "What can run where"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-use-client-boundary]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Some code may only run on the server (secrets, database) and some only in the browser (`window`, `localStorage`). Mark modules so mistakes fail at build time.

**Example:** add `import 'server-only'` to `lib/db.ts` so importing it from a client file breaks the build.

## Key idea
The `server-only` package turns "oops, I shipped my database code to the browser" into a build error. For browser-only APIs, use them inside `useEffect` or event handlers.

## Worked example
| Code | Server Component | Client Component render | Client effect or event |
|---|---|---|---|
| `process.env.SECRET` | yes | no (undefined) | no |
| `window.innerWidth` | no | no (server pre-render) | yes |
| `localStorage` | no | no | yes |

## Code
```typescript
// lib/db.ts
import 'server-only';                     // build error if a client file imports this
import { PrismaClient } from '@prisma/client';

export const db = new PrismaClient();
```

## Trade-offs
Guards cost one import and catch leaks early. Client components still pre-render on the server, so browser APIs must wait for effects or events.

## Mistakes
- Reading `window` during render in a client component, which crashes the server pre-render.
- Using the `NEXT_PUBLIC_` prefix on a secret, which bakes it into the browser bundle.
- Assuming a file is safe because it is "only imported by a page"; one client import is enough to leak it.

## Self-check
Q: What does `import 'server-only'` do?
A: It makes the build fail if that module is ever imported into client code.
