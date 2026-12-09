---
id: nextjs-common-boundary-errors
topic: nextjs
part: server-and-client-components
title: "Common server/client errors"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-what-runs-where]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Most beginner errors come from using client features in Server Components, or passing things across the boundary that cannot cross.

**Example:** an error that `useState` only works in Client Components means a component using hooks is missing `'use client'`.

## Key idea
Read the error for the feature it names (hook, event handler, function prop) and move just that piece into a small Client Component.

## Worked example
| Error (shortened) | Cause | Fix |
|---|---|---|
| useState only works in Client Components | hook in a server file | add `'use client'` to that component |
| Event handlers cannot be passed to Client Component props | `onClick={() => ...}` from a server file | move the handler into a client component |
| Functions cannot be passed directly to Client Components | normal function prop | pass data, or a Server Action |
| Hydration failed | server and client HTML differ | avoid `Date.now()`, random values and `window` in render |

## Code
```typescript
// Fix for "Event handlers cannot be passed": the handler lives in a client component
'use client';
export function DeleteButton({ id, onDelete }: { id: number; onDelete: (id: number) => Promise<void> }) {
  return <button onClick={() => confirm('Delete?') && onDelete(id)}>Delete</button>;  // onDelete is a Server Action
}
```

## Trade-offs
Small client components are a little more code but keep the page server-rendered. Hydration errors are best fixed at the cause (render the same output on both sides) rather than silenced.

## Mistakes
- Silencing hydration warnings with `suppressHydrationWarning` everywhere instead of fixing the mismatch.
- Turning a whole page into a client component to fix one error.
- Rendering the current time or random IDs during render.

## Self-check
Q: Why does `new Date().toLocaleTimeString()` in render often cause a hydration error?
A: The server and the browser render it at different moments (and maybe in different time zones), so the HTML does not match.
