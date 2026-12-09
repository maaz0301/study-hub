---
id: nextjs-ab-tests-and-geo
topic: nextjs
part: proxy-formerly-middleware
title: "A/B tests and location-based rules"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-redirects-rewrites-headers]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
The proxy can put users into test groups or send them to a country-specific page before rendering.

**Example:** half of visitors see `/home-b` (via rewrite) while the URL stays `/`.

## Key idea
Assign the group once, store it in a cookie so the user stays in it, and rewrite to the variant. For location, read the country from your host (for example a header your platform sets).

## Worked example
| Visit | Cookie | Group | Rewrite to |
|---|---|---|---|
| first | none | random: B | `/variants/b`, set cookie `ab=b` |
| second | `ab=b` | B | `/variants/b` |
| another user, first | none | random: A | `/variants/a` |

## Code
```typescript
// proxy.ts: sticky A/B test on the home page
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const group = request.cookies.get('ab')?.value ?? (Math.random() < 0.5 ? 'a' : 'b');
  const res = NextResponse.rewrite(new URL(`/variants/${group}`, request.url));
  res.cookies.set('ab', group, { maxAge: 60 * 60 * 24 * 30 });   // keep the same group for 30 days
  return res;
}
export const config = { matcher: ['/'] };
```

## Trade-offs
Experiments without client-side flicker. Each variant must be a real route, and cookie-based logic makes those requests dynamic.

## Mistakes
- Picking a random group on every request, so users flip between variants.
- Relying on the removed `request.geo`; get location data from your hosting platform instead.
- Forgetting to track which group converted, making the test useless.

## Self-check
Q: Why store the A/B group in a cookie?
A: So the same user keeps seeing the same variant on every visit.
