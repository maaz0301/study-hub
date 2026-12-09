---
id: nextjs-loading-error-not-found
topic: nextjs
part: routing
title: "loading.tsx, error.tsx and not-found.tsx"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-layouts]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Special files give a segment its own loading screen, error screen and 404 page.

**Example:** `app/dashboard/loading.tsx` shows a skeleton while the dashboard page is still fetching data.

## Key idea
`loading.tsx` wraps the page in a React Suspense boundary; `error.tsx` wraps it in an error boundary and must be a Client Component; `not-found.tsx` renders when you call `notFound()`.

## Diagram
```text
<Layout>
  <ErrorBoundary fallback={error.tsx}>
    <Suspense fallback={loading.tsx}>
      <Page />        // notFound() -> not-found.tsx
    </Suspense>
  </ErrorBoundary>
</Layout>
```

## Worked example
| What happens in the page | What the user sees |
|---|---|
| still awaiting data | `loading.tsx` |
| throws an error | `error.tsx` with a retry button |
| calls `notFound()` | `not-found.tsx` (404) |
| error in the root layout | `global-error.tsx` (needs its own `<html>` and `<body>`) |

## Code
```typescript
// app/dashboard/error.tsx: error boundaries must be Client Components
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <p>Something went wrong.</p>
      <button onClick={() => reset()}>Try again</button>  {/* re-renders the segment */}
    </div>
  );
}
```

## Trade-offs
Errors stay contained to one segment, so the rest of the page (and its layout) keeps working. The docs also describe a newer `retry` prop (stable since 16.3); `reset` still works.

## Mistakes
- Forgetting `'use client'` in `error.tsx`.
- Expecting `error.tsx` to catch errors thrown in the layout of the same folder; it only catches errors below that layout.
- Showing raw error messages to users in production; log details on the server instead.

## Self-check
Q: Why does `loading.tsx` not need any code to show and hide itself?
A: Next.js wraps the page in a Suspense boundary with `loading.tsx` as the fallback, so React shows it until the page is ready.
