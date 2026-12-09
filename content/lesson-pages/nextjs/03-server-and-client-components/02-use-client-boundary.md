---
id: nextjs-use-client-boundary
topic: nextjs
part: server-and-client-components
title: "The 'use client' boundary"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-components-default]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Put `'use client'` at the top of a file to make it a Client Component. Everything it imports also becomes client code.

**Example:** a `LikeButton` with `useState` and `onClick` needs `'use client'`; the page that renders it can stay a Server Component.

## Key idea
`'use client'` marks an entry point into the browser bundle. Put it as low in the tree as you can, on the small interactive pieces, not on whole pages.

## Diagram
```text
page.tsx (server)
  Header (server)
  PostBody (server)
  LikeButton  'use client'   <- only this and its imports ship JS
```

## Worked example
| File | Directive | Runs where |
|---|---|---|
| `app/post/[id]/page.tsx` | none | server |
| `components/PostBody.tsx` | none | server |
| `components/LikeButton.tsx` | `'use client'` | server (first HTML) and browser |
| `lib/format.ts` imported by `LikeButton` | none | also in the browser bundle |

## Code
```typescript
// components/LikeButton.tsx
'use client';                              // the boundary: this file and its imports go to the browser
import { useState } from 'react';

export function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial);
  return <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>;
}
```

## Trade-offs
Small client islands keep the page fast. Moving the boundary up the tree is easier to write but ships more code and loses server-only abilities below it.

## Mistakes
- Thinking Client Components only run in the browser; they are also rendered to HTML on the server first.
- Putting `'use client'` in a layout, which turns everything it imports into client code.
- Importing a server-only module (such as a database client) into a client file.

## Self-check
Q: Do Client Components render on the server at all?
A: Yes, for the first HTML. They then hydrate in the browser and become interactive.
