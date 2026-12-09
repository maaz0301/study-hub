---
id: nextjs-devnotes-dashboard-deploy
topic: nextjs
part: capstone-devnotes
title: "DevNotes: the dashboard and going live"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-devnotes-comments, nextjs-deploy-on-vercel]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
The dashboard is server-rendered per author and shows drafts, stats and an editor. Then deploy with environment variables, a production database and monitoring.

**Example:** `/dashboard` streams the drafts list first and the slower stats panel after.

## Key idea
Dynamic pages stay fast with parallel fetches and Suspense. Before launch, run lint, types, unit and E2E tests, set secrets per environment, and add error reporting.

## Worked example
| Launch check | Done when |
|---|---|
| env vars | `DATABASE_URL`, `AUTH_SECRET`, GitHub keys set for Production and Preview |
| database | migrations applied to production |
| tests | lint, types, unit and Playwright pass in CI |
| SEO | metadata, sitemap, robots, OG images |
| monitoring | `instrumentation.ts` reports errors |

## Code
```typescript
// app/(app)/dashboard/page.tsx
import { Suspense } from 'react';

export default async function Dashboard() {
  const drafts = await getMyDrafts();                 // DAL: checks the session
  return (
    <main>
      <h1>Your drafts</h1>
      <DraftList drafts={drafts} />
      <Suspense fallback={<p>Loading stats…</p>}>
        <Stats />                                     {/* slower query, streamed in */}
      </Suspense>
    </main>
  );
}
```

## Trade-offs
The whole app uses each Next.js feature where it fits: cached public pages, dynamic private pages, Server Actions for writes. Next steps: image uploads, search, and roles for editors.

## Mistakes
- Launching without running the production build and tests.
- Using the same database for previews and production.
- No error reporting, so the first sign of a bug is a user email.

## Self-check
Q: Name the three rendering approaches DevNotes uses.
A: Cached (prerendered) public pages, dynamic server-rendered dashboard pages, and streamed Suspense holes for comments and stats.
