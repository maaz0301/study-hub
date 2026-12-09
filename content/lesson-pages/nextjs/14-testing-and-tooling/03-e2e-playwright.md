---
id: nextjs-e2e-playwright
topic: nextjs
part: testing-and-tooling
title: "End-to-end tests with Playwright"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-component-tests]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
End-to-end tests run your real app in a real browser and click through flows like sign-up or creating a post.

**Example:** log in, create a post, then check it appears on the home page.

## Key idea
Run E2E tests against a production build (`next build` + `next start`) so caching, Server Actions and routing behave as they will for users.

## Worked example
| Step | Playwright |
|---|---|
| open | `await page.goto('/posts/new')` |
| fill | `await page.getByLabel('Title').fill('Hello')` |
| submit | `await page.getByRole('button', { name: 'Save' }).click()` |
| check | `await expect(page.getByRole('heading', { name: 'Hello' })).toBeVisible()` |

## Code
```typescript
// e2e/posts.spec.ts
import { test, expect } from '@playwright/test';

test('creates a post', async ({ page }) => {
  await page.goto('/posts/new');
  await page.getByLabel('Title').fill('Hello Next.js');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('heading', { name: 'Hello Next.js' })).toBeVisible();
});
```

## Trade-offs
The most realistic tests, covering server and client together. They are slower and need test data and a running app, so keep them to the important flows.

## Mistakes
- Running E2E tests against `next dev` and missing production-only bugs.
- Sharing one database between test runs without resetting it.
- Using fixed `waitForTimeout` sleeps instead of waiting for elements.

## Self-check
Q: Why run end-to-end tests on a production build?
A: Caching, prerendering and bundling only behave like production in a production build.
