---
id: nextjs-parallel-vs-sequential
topic: nextjs
part: data-fetching-and-caching
title: "Parallel vs sequential fetching"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-fetch-in-server-components]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
If two requests do not depend on each other, start them both before awaiting either. Otherwise each one waits for the previous one: a waterfall.

**Example:** loading an artist and their albums one after the other takes 300 + 300 ms; in parallel it takes about 300 ms.

## Key idea
Create the promises first, then `await Promise.all([...])`. Only make calls sequential when the second needs the first one's result.

## Diagram
```text
sequential:  [artist 300ms][albums 300ms]           = 600 ms
parallel:    [artist 300ms]
             [albums 300ms]                          = 300 ms
```

## Worked example
| Approach | Timeline | Total |
|---|---|---|
| `await a(); await b();` | a then b | 600 ms |
| `await Promise.all([a(), b()])` | a and b together | 300 ms |
| b needs a's id | must be sequential, or stream b in a Suspense boundary | 600 ms, but a shows early |

## Code
```typescript
// app/artist/[id]/page.tsx
export default async function Artist({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [artist, albums] = await Promise.all([   // both requests start at once
    getArtist(id),
    getAlbums(id),
  ]);
  return <><h1>{artist.name}</h1><AlbumList albums={albums} /></>;
}
```

## Trade-offs
Parallel fetching cuts waiting time, but if one request fails `Promise.all` rejects; use `Promise.allSettled` when partial data is acceptable. Streaming with Suspense is another fix: show what is ready first.

## Mistakes
- Awaiting each fetch on its own line out of habit.
- Fetching in a parent and again in a child, creating a waterfall between components.
- Using `Promise.all` when one failure should not break the whole page.

## Self-check
Q: When is a sequential fetch the right choice?
A: When the second request needs data from the first, for example an id it returns.
