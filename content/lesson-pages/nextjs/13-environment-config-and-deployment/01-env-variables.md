---
id: nextjs-env-variables
topic: nextjs
part: environment-config-and-deployment
title: "Environment variables and NEXT_PUBLIC_"
level: beginner
tags: [nextjs]
languages: [bash]
prerequisites: [nextjs-what-runs-where]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Put secrets and settings in `.env` files. Variables are server-only unless their name starts with `NEXT_PUBLIC_`, which makes them available in the browser.

**Example:** `DATABASE_URL` stays on the server; `NEXT_PUBLIC_SITE_URL` can be read in client code.

## Key idea
`NEXT_PUBLIC_` values are copied into the JavaScript bundle at build time. Changing them later requires a rebuild, and anyone can read them.

## Worked example
| File | Loaded when | Commit to git? |
|---|---|---|
| `.env` | always | only non-secret defaults |
| `.env.local` | always, overrides | no |
| `.env.development` / `.env.production` | that mode | only non-secrets |
| host dashboard (Vercel etc.) | production | n/a |

## Code
```bash
# .env.local (never committed)
DATABASE_URL="postgres://user:pass@localhost:5432/devnotes"   # server only
NEXT_PUBLIC_SITE_URL="http://localhost:3000"                   # visible in the browser
```

## Trade-offs
Simple and standard. Because public values are baked in at build time, one build cannot be reused with different public settings without extra work.

## Mistakes
- Prefixing an API secret with `NEXT_PUBLIC_`.
- Committing `.env.local`.
- Changing a `NEXT_PUBLIC_` value on the host and expecting it to apply without rebuilding.

## Self-check
Q: When is a `NEXT_PUBLIC_` variable read?
A: At build time; its value is inlined into the client bundle.
