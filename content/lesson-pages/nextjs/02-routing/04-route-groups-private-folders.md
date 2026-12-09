---
id: nextjs-route-groups-private-folders
topic: nextjs
part: routing
title: "Route groups and private folders"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-layouts]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
A folder in parentheses, like `(marketing)`, groups routes without adding to the URL. A folder starting with `_`, like `_components`, is private and never becomes a route.

**Example:** `app/(marketing)/about/page.tsx` is still `/about`.

## Key idea
Route groups let different sections share different layouts (a marketing layout and an app layout) while keeping clean URLs.

## Diagram
```text
app/
  (marketing)/layout.tsx     big header
    about/page.tsx           -> /about
  (app)/layout.tsx           sidebar
    dashboard/page.tsx       -> /dashboard
  _components/Button.tsx     never a route
```

## Worked example
| File | URL | Layout used |
|---|---|---|
| `app/(marketing)/about/page.tsx` | `/about` | marketing |
| `app/(app)/dashboard/page.tsx` | `/dashboard` | app |
| `app/_lib/db.ts` | none | none |

## Code
```typescript
// app/(app)/layout.tsx: only pages inside (app) get the sidebar
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="app-shell"><aside>Menu</aside>{children}</div>;
}
```

## Trade-offs
Groups keep big apps organised. Two groups must not define the same URL (for example both having `about/page.tsx`), or the build fails.

## Mistakes
- Expecting `(marketing)` to appear in the URL.
- Creating the same path in two groups, which causes a conflict error.
- Using `_folder` and wondering why its `page.tsx` is not reachable.

## Self-check
Q: What is the URL of `app/(shop)/cart/page.tsx`?
A: `/cart`; the group name in parentheses is not part of the URL.
