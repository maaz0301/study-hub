---
id: nextjs-linting-and-typed-routes
topic: nextjs
part: testing-and-tooling
title: "Linting and typed routes"
level: beginner
tags: [nextjs]
languages: [json]
prerequisites: [nextjs-typescript-setup]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Linting finds common mistakes; typed routes make TypeScript check that your links point to real pages. In Next.js 16, `next lint` was removed and `next build` no longer lints.

**Example:** with `typedRoutes: true`, `<Link href="/blgo">` is a type error.

## Key idea
Run ESLint (with the Next.js config) or Biome directly as a script, and in CI. Turn on `typedRoutes` in `next.config.ts` for link checking.

## Worked example
| Check | Command or setting |
|---|---|
| lint | `npm run lint` running `eslint` |
| types | `tsc --noEmit` after `next typegen` |
| links | `typedRoutes: true` |
| CI | lint + types + tests on every PR |

## Code
```json
{
  "scripts": {
    "lint": "eslint",
    "typecheck": "next typegen && tsc --noEmit",
    "test": "vitest run",
    "e2e": "playwright test"
  }
}
```

## Trade-offs
Cheap to run and catches mistakes before review. Strict rules can be noisy; agree on a rule set as a team.

## Mistakes
- Relying on `next build` to lint (it no longer does).
- Running `tsc` before route types are generated.
- Disabling rules instead of fixing the issue they point to.

## Self-check
Q: How do you lint a Next.js 16 project?
A: Run ESLint or Biome directly, for example with an `npm run lint` script that calls `eslint`.
