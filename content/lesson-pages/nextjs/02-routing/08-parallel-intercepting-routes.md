---
id: nextjs-parallel-intercepting-routes
topic: nextjs
part: routing
title: "Parallel and intercepting routes (modals)"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-layouts, nextjs-link-and-navigation]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
Parallel routes render several pages in one layout at once using named slots (`@modal`, `@feed`). Intercepting routes show a route inside the current page, for example a photo in a modal, while the URL still changes.

**Example:** clicking a photo opens `/photo/1` in a modal over the feed; refreshing that URL shows the full photo page.

## Key idea
A slot folder `@modal` becomes a `modal` prop on the layout. The folder `(.)photo/[id]` intercepts `/photo/[id]` during client navigation. Every slot needs a `default.tsx` (required since Next.js 16).

## Diagram
```text
app/
  layout.tsx                      ({ children, modal })
  @modal/default.tsx              returns null when no modal is open
  @modal/(.)photo/[id]/page.tsx   modal version
  photo/[id]/page.tsx             full-page version
```

## Worked example
| Action | URL | What renders |
|---|---|---|
| open the feed | `/` | feed, modal slot = `default.tsx` (nothing) |
| click photo 1 | `/photo/1` | feed + modal (intercepted route) |
| refresh | `/photo/1` | full photo page (no interception on a hard load) |
| press back | `/` | modal closes |

## Code
```typescript
// app/layout.tsx: the @modal slot arrives as a prop
export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {modal}   {/* null from @modal/default.tsx unless a modal route is active */}
      </body>
    </html>
  );
}
```

## Trade-offs
Modals get real, shareable URLs and the back button works. The file structure is harder to read, and a missing `default.tsx` breaks the build in Next.js 16.

## Mistakes
- Forgetting `@modal/default.tsx`.
- Expecting interception on a hard refresh; it only happens during client navigation.
- Using the wrong marker: `(.)` is the same level, `(..)` one level up, `(...)` from the app root.

## Self-check
Q: Why does refreshing `/photo/1` show the full page instead of the modal?
A: Interception only applies to client-side navigation; a hard load renders the real `photo/[id]/page.tsx`.
