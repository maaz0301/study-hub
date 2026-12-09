---
id: nextjs-app-document-api-routes
topic: nextjs
part: pages-router-legacy
title: "_app, _document and API routes"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-pages-router-overview]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`_app.tsx` wraps every page (global CSS, providers), `_document.tsx` customises the HTML shell, and files in `pages/api/` are API endpoints with `req` and `res`.

**Example:** `pages/api/hello.ts` answers `/api/hello` with `res.status(200).json({ ok: true })`.

## Key idea
In the App Router, both `_app` and `_document` are replaced by the root `app/layout.tsx`, and API routes by `route.ts` handlers using Web `Request`/`Response`.

## Worked example
| Pages Router | App Router |
|---|---|
| `_app.tsx`: providers, global CSS | root `layout.tsx` |
| `_document.tsx`: `<Html>`, `<Head>` | root `layout.tsx` with `<html>` and `<body>` |
| `pages/api/x.ts` with `(req, res)` | `app/api/x/route.ts` with `GET(request)` |

## Code
```typescript
// pages/api/hello.ts (Pages Router API route)
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end();
  res.status(200).json({ ok: true });
}
```

## Trade-offs
Familiar Node-style handlers. Route Handlers use Web standards instead, which work the same across runtimes.

## Mistakes
- Putting data fetching in `_document`; it only renders on the server and should only shape HTML.
- Forgetting to check `req.method` in an API route.
- Copying `NextApiRequest` code directly into a `route.ts` file.

## Self-check
Q: What replaces both `_app.tsx` and `_document.tsx` in the App Router?
A: The root `app/layout.tsx`.
