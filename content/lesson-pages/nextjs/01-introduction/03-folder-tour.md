---
id: nextjs-folder-tour
topic: nextjs
part: introduction
title: "A tour of the project folders"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-create-a-project]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
A new project has a few important places: `app/` for routes, `public/` for static files, and config files at the root.

**Example:** `public/logo.png` is served at `/logo.png`; `app/blog/page.tsx` is the `/blog` page.

## Key idea
Only special file names inside `app/` (such as `page.tsx`, `layout.tsx`, `route.ts`) create routes. Other files there are just code you can import.

## Diagram
```text
my-app/
  app/            routes: layout.tsx, page.tsx, globals.css
  public/         static files served from "/"
  next.config.ts  framework options
  package.json    scripts: dev, build, start
  tsconfig.json   TypeScript, including the @/* alias
```

## Worked example
| File | URL or role |
|---|---|
| `app/layout.tsx` | root layout: wraps every page, holds `<html>` and `<body>` |
| `app/page.tsx` | `/` |
| `app/blog/page.tsx` | `/blog` |
| `app/blog/utils.ts` | no route, just a module |
| `public/robots.txt` | `/robots.txt` |

## Code
```typescript
// app/layout.tsx: the root layout is required and wraps every page
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>   {/* the current page renders here */}
    </html>
  );
}
```

## Trade-offs
Keeping helpers next to the routes that use them is convenient (colocation). Larger apps often add `src/` or a `lib/` folder to keep `app/` focused on routes.

## Mistakes
- Putting images in `app/` and expecting a URL; static files belong in `public/`.
- Deleting the root layout: every App Router app needs `app/layout.tsx` with `<html>` and `<body>`.
- Writing `public/` in the URL (`/public/logo.png`); the folder name is not part of the path.

## Self-check
Q: Does `app/blog/helpers.ts` create a route?
A: No. Only special files such as `page.tsx` or `route.ts` make a segment reachable; other files are plain modules.
