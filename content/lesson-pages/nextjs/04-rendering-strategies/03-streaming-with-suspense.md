---
id: nextjs-streaming-with-suspense
topic: nextjs
part: rendering-strategies
title: "Streaming with Suspense"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-static-vs-dynamic, nextjs-loading-error-not-found]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Streaming sends the page in pieces: the fast parts arrive first and slow parts fill in when their data is ready.

**Example:** the page header and layout show at once, while a slow "Recommended for you" list shows a skeleton until it loads.

## Key idea
Wrap a slow async component in `<Suspense fallback={...}>`. The server sends the fallback first, then streams the real HTML into the same spot. `loading.tsx` does this for a whole page.

## Diagram
```text
time ->
[header][layout][skeleton.......]        sent at once
                [recommendations]        streamed in when ready
```

## Worked example
| Time | Browser shows |
|---|---|
| 50 ms | layout, header, product details, skeleton for reviews |
| 400 ms | reviews replace the skeleton |
| 900 ms | recommendations replace their skeleton |

## Code
```typescript
// app/product/[id]/page.tsx
import { Suspense } from 'react';

export default async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <ProductDetails id={id} />                       {/* fast */}
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews id={id} />                            {/* slow async Server Component */}
      </Suspense>
    </>
  );
}
```

## Trade-offs
Users see something useful sooner and slow data no longer blocks the whole page. Too many small boundaries can make the page jump around; group related parts behind one boundary.

## Mistakes
- Awaiting all data at the top of the page, which blocks streaming entirely.
- Putting the Suspense boundary inside the slow component instead of around it.
- Fallbacks with a different size from the real content, causing layout shift.

## Self-check
Q: Where must the `<Suspense>` boundary go: inside or around the slow component?
A: Around it, in the parent. The boundary shows its fallback while the child inside it is still waiting.
