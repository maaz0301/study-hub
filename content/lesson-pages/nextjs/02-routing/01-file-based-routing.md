---
id: nextjs-file-based-routing
topic: nextjs
part: routing
title: "File-based routing"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-folder-tour]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
In the App Router, folders inside `app/` are URL segments and a `page.tsx` file makes that segment a page.

**Example:** `app/dashboard/settings/page.tsx` is the page at `/dashboard/settings`.

## Key idea
Folder = segment, `page.tsx` = something to show. A folder without `page.tsx` is not reachable, which lets you organise code without creating URLs.

## Diagram
```text
app/
  page.tsx                      ->  /
  blog/page.tsx                 ->  /blog
  blog/[slug]/page.tsx          ->  /blog/any-post
  dashboard/settings/page.tsx   ->  /dashboard/settings
```

## Worked example
| URL requested | Folder | File rendered |
|---|---|---|
| `/` | `app` | `app/page.tsx` |
| `/blog` | `app/blog` | `app/blog/page.tsx` |
| `/dashboard` | `app/dashboard` | none: 404 if there is no `page.tsx` |
| `/dashboard/settings` | `app/dashboard/settings` | `app/dashboard/settings/page.tsx` |

## Code
```typescript
// app/dashboard/settings/page.tsx  ->  /dashboard/settings
export default function SettingsPage() {
  return <h1>Settings</h1>;   // a page must default-export a component
}
```

## Trade-offs
Routes are visible in the file tree, so new developers find pages quickly. Very large apps get deep folder trees; route groups (later lesson) help organise them.

## Mistakes
- Naming the file `index.tsx` (Pages Router style) instead of `page.tsx`.
- Using a named export; the page must be the default export.
- Expecting a folder with only a layout to be reachable without a `page.tsx`.

## Self-check
Q: What URL does `app/shop/cart/page.tsx` serve?
A: `/shop/cart`.
