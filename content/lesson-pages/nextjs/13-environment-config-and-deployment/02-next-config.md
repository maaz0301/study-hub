---
id: nextjs-next-config
topic: nextjs
part: environment-config-and-deployment
title: "next.config.ts"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-env-variables]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`next.config.ts` holds framework options: images, redirects, headers, output mode, Cache Components and more.

**Example:** turning on `cacheComponents`, `typedRoutes` and an image remote pattern in one file.

## Key idea
It is TypeScript with the `NextConfig` type, so typos are caught. Many options moved out of `experimental` in Next.js 16 (for example `turbopack` and `cacheComponents` are top-level).

## Worked example
| Option | Purpose |
|---|---|
| `cacheComponents: true` | `'use cache'` and partial prerendering |
| `typedRoutes: true` | type-checked links |
| `images.remotePatterns` | allowed remote image hosts |
| `async redirects()` / `headers()` | fixed redirects and response headers |
| `output: 'standalone'` | minimal server folder for Docker |

## Code
```typescript
// next.config.ts
import type { NextConfig } from 'next';

const config: NextConfig = {
  cacheComponents: true,
  typedRoutes: true,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }] },
  async headers() {
    return [{ source: '/(.*)', headers: [{ key: 'X-Frame-Options', value: 'DENY' }] }];
  },
};
export default config;
```

## Trade-offs
One place for framework behaviour. Options change between versions, so check the upgrade guide when copying config from older projects.

## Mistakes
- Copying `experimental.ppr` or `experimental.dynamicIO`; they were removed in Next.js 16.
- Using `serverRuntimeConfig`/`publicRuntimeConfig`, which were removed; use environment variables.
- Forgetting to restart the dev server after changing config.

## Self-check
Q: What replaced `serverRuntimeConfig` in Next.js 16?
A: Plain environment variables (read on the server through `process.env`).
