---
id: nextjs-layouts
topic: nextjs
part: routing
title: "Pages and layouts"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-file-based-routing]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A layout is UI shared by every page inside its folder, such as a header or sidebar. It receives the page as `children`.

**Example:** `app/dashboard/layout.tsx` wraps `/dashboard`, `/dashboard/settings` and every other page under it.

## Key idea
Layouts nest and stay mounted while you navigate between their child pages, so their state (an open menu, a scroll position) is kept and they do not re-render.

## Diagram
```text
app/layout.tsx                    <html><body> + header
  app/dashboard/layout.tsx        sidebar
    app/dashboard/page.tsx            /dashboard
    app/dashboard/settings/page.tsx   /dashboard/settings
```

## Worked example
| Navigation | Root layout | Dashboard layout | Page |
|---|---|---|---|
| open `/dashboard` | renders | renders | dashboard page |
| go to `/dashboard/settings` | kept | kept | settings page renders |
| go to `/` | kept | unmounted | home page renders |

## Code
```typescript
// app/dashboard/layout.tsx: wraps every page under /dashboard
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <nav>Sidebar</nav>          {/* stays mounted between dashboard pages */}
      <main>{children}</main>     {/* the current page */}
    </div>
  );
}
```

## Trade-offs
Layouts avoid repeating UI and keep state across navigation. Because they do not re-render on navigation, they are the wrong place for something that must change on every page (use the page, or a `template.tsx`).

## Mistakes
- Forgetting to render `{children}`, so pages under the layout show nothing.
- Putting `<html>` and `<body>` in a nested layout; only the root layout has them.
- Expecting a layout to re-run its data fetch on every child navigation.

## Self-check
Q: When you move from `/dashboard` to `/dashboard/settings`, does the dashboard layout re-render?
A: No. Shared layouts are kept; only the part that changed (the page) renders.
