---
id: nextjs-code-splitting-dynamic-imports
topic: nextjs
part: performance
title: "Code splitting and dynamic imports"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-use-client-boundary]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Next.js already splits code per route. For heavy client components that are not needed right away, load them only when needed with `next/dynamic`.

**Example:** a chart library loads only when the user opens the "Charts" tab.

## Key idea
`dynamic(() => import('./Chart'))` creates a separate chunk. `{ ssr: false }` skips server rendering and is only allowed inside Client Components.

## Worked example
| Component | Size | Loaded |
|---|---|---|
| page shell | small | at once |
| `Chart` via `dynamic()` | 180 kB | when it first renders |
| `Editor` via `dynamic(..., { ssr: false })` | 300 kB | in the browser only, after hydration |

## Code
```typescript
'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const Chart = dynamic(() => import('./Chart'), { loading: () => <p>Loading chart…</p> });

export function ChartTab() {
  const [open, setOpen] = useState(false);
  return <>{open ? <Chart /> : <button onClick={() => setOpen(true)}>Show chart</button>}</>;
}
```

## Trade-offs
Smaller first load for pages with heavy widgets. Each dynamic chunk is an extra request when it is needed, so do not split tiny components.

## Mistakes
- Using `ssr: false` in a Server Component, which is not allowed.
- Dynamically importing small components and adding network round trips for nothing.
- Making components client-side only to "fix" `window` errors that a `useEffect` would solve.

## Self-check
Q: Where is `dynamic(..., { ssr: false })` allowed?
A: Only inside Client Components.
