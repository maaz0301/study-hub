---
id: nextjs-link-and-navigation
topic: nextjs
part: routing
title: "Link and navigation hooks"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-file-based-routing]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Use the `<Link>` component for links between pages, and hooks from `next/navigation` when you need the router in code.

**Example:** `<Link href="/blog">Blog</Link>` navigates without a full page reload.

## Key idea
`<Link>` does client-side navigation and prefetches routes as they enter the viewport. `useRouter`, `usePathname` and `useSearchParams` only work in Client Components.

## Worked example
| Need | Use |
|---|---|
| A normal link | `<Link href="/blog">` |
| Go somewhere after a click | `useRouter().push('/blog')` |
| Highlight the current menu item | `usePathname()` |
| Read `?q=` in a client component | `useSearchParams()` |
| Redirect from server code | `redirect('/login')` |

## Code
```typescript
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const active = usePathname() === href;               // current URL path
  return <Link href={href} aria-current={active ? 'page' : undefined}>{children}</Link>;
}
```

## Trade-offs
Client navigation keeps layouts mounted and feels instant. Prefetching uses some bandwidth; you can turn it off per link with `prefetch={false}`.

## Mistakes
- Using `<a href>` for internal links, which reloads the whole page.
- Importing `useRouter` from `next/router` (Pages Router) instead of `next/navigation`.
- Calling these hooks in a Server Component; they need `'use client'`.

## Self-check
Q: Which import gives the App Router version of `useRouter`?
A: `import { useRouter } from 'next/navigation'`.
