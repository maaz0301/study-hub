---
id: nextjs-redirects
topic: nextjs
part: routing
title: "Redirects"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-link-and-navigation]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
You can send users to another URL from server code with `redirect()`, from config with `redirects()` in `next.config.ts`, or from the proxy before the page runs.

**Example:** a page that needs login calls `redirect('/login')` when there is no session.

## Key idea
Pick the earliest place that has the information: fixed old-to-new URLs go in config, per-request rules go in the proxy or the page, and after a form action call `redirect` in the Server Action.

## Worked example
| Situation | Where | Status |
|---|---|---|
| `/old-blog` moved to `/blog` for good | `next.config.ts` with `permanent: true` | 308 |
| Not logged in on a page | `redirect('/login')` in the page | 307 |
| After creating a post | `redirect('/posts/1')` in the Server Action | 303 |
| Permanent move decided in code | `permanentRedirect()` | 308 |

## Code
```typescript
// next.config.ts: fixed redirects, checked before any page runs
import type { NextConfig } from 'next';

const config: NextConfig = {
  async redirects() {
    return [{ source: '/old-blog/:slug', destination: '/blog/:slug', permanent: true }];
  },
};
export default config;
```

## Trade-offs
Config redirects are fast and need no code, but cannot look at the user. Code redirects can, but run later. `redirect()` works by throwing, so code after it never runs.

## Mistakes
- Wrapping `redirect()` in `try/catch`, which swallows the redirect.
- Using permanent redirects for temporary rules; browsers cache 308s.
- Calling `redirect()` during a Client Component render instead of `useRouter().push` in an event.

## Self-check
Q: Why should `redirect()` not be called inside a `try` block?
A: It works by throwing a special error; a surrounding `catch` would catch it and stop the redirect.
