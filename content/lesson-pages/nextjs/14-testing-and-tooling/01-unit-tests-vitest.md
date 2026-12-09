---
id: nextjs-unit-tests-vitest
topic: nextjs
part: testing-and-tooling
title: "Unit tests with Vitest or Jest"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-dev-build-start]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Unit tests check small pieces of logic, such as a permission function or a formatter, quickly and without a browser.

**Example:** test that `canEditPost` returns true for the author and false for others.

## Key idea
The official testing guide documents Vitest, Jest, Playwright and Cypress. Pure functions and synchronous components are easy to unit test; async Server Components are better covered by end-to-end tests.

## Worked example
| Test | Input | Expected |
|---|---|---|
| author edits own post | user 1, post by 1 | true |
| other user | user 2, post by 1 | false |
| admin | admin, post by 1 | true |
| logged out | null | false |

## Code
```typescript
// lib/permissions.test.ts (Vitest)
import { describe, expect, it } from 'vitest';
import { canEditPost } from './permissions';

describe('canEditPost', () => {
  it('lets the author edit', () => expect(canEditPost({ id: 1, role: 'reader' }, { authorId: 1 })).toBe(true));
  it('blocks other readers', () => expect(canEditPost({ id: 2, role: 'reader' }, { authorId: 1 })).toBe(false));
  it('blocks logged-out users', () => expect(canEditPost(null, { authorId: 1 })).toBe(false));
});
```

## Trade-offs
Fast and precise, run on every save. They cannot prove that pages, routing and caching work together; that is what end-to-end tests are for.

## Mistakes
- Trying to unit test async Server Components in jsdom.
- Testing implementation details instead of behaviour.
- Mixing unit tests with tests that need a real database.

## Self-check
Q: What does the Next.js testing guide recommend for async Server Components?
A: End-to-end tests rather than unit tests.
