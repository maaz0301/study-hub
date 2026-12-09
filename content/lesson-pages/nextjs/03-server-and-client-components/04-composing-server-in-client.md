---
id: nextjs-composing-server-in-client
topic: nextjs
part: server-and-client-components
title: "Server Components inside Client Components"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-passing-props-across]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A Client Component cannot import a Server Component, but it can receive one as `children` (or another prop) and render it.

**Example:** a client-side `Collapsible` can show a server-rendered panel passed in as children.

## Key idea
Composition, not import: the server renders the Server Component first, and the client component just places the result where `{children}` is.

## Worked example
| Pattern | Works? | Why |
|---|---|---|
| `Collapsible.tsx` (client) imports `Stats` | no | the import would make it client code |
| `page.tsx` renders `<Collapsible><Stats/></Collapsible>` | yes | the server renders `Stats` first |
| the client wrapper passes its state to `Stats` | no | `Stats` is already rendered |

## Code
```typescript
// app/page.tsx (server): pass the server-rendered panel as children
import { Collapsible } from '@/components/Collapsible';  // 'use client' inside
import { Stats } from '@/components/Stats';              // async Server Component

export default function Page() {
  return (
    <Collapsible title="Stats">
      <Stats />      {/* rendered on the server, placed by the client component */}
    </Collapsible>
  );
}
```

## Trade-offs
You keep interactive wrappers small and heavy data parts on the server. The child cannot receive state from the client wrapper; if it needs that, it must become a client component too.

## Mistakes
- Importing a Server Component into a client file and losing its server features.
- Expecting the client wrapper to pass its state down to a server child.
- Making the whole page a client component just to add one toggle.

## Self-check
Q: How do you show an async Server Component inside a client-side modal?
A: Render the modal from a Server Component and pass the async component to it as `children`.
