---
id: nextjs-component-tests
topic: nextjs
part: testing-and-tooling
title: "Component tests with Testing Library"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-unit-tests-vitest]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Component tests render a Client Component and interact with it like a user: click, type, then check what appears.

**Example:** clicking the Like button shows "Like (1)".

## Key idea
Query by role and text (what users see), not by class names. Run them with Vitest or Jest and a DOM environment such as jsdom.

## Worked example
| Step | Code | Expect |
|---|---|---|
| render | `render(<LikeButton initial={0} />)` | "Like (0)" |
| click | `await user.click(button)` | |
| check | `getByRole('button')` | text "Like (1)" |

## Code
```typescript
// components/LikeButton.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { LikeButton } from './LikeButton';

it('counts likes', async () => {
  render(<LikeButton initial={0} />);
  await userEvent.click(screen.getByRole('button', { name: /like/i }));
  expect(screen.getByRole('button')).toHaveTextContent('Like (1)');
});
```

## Trade-offs
Gives confidence in interactive pieces without starting the whole app. Components that call Server Actions need those actions mocked.

## Mistakes
- Selecting elements by CSS class.
- Forgetting to `await` user events.
- Rendering components that use `next/navigation` hooks without mocking them.

## Self-check
Q: Why query by role instead of class name?
A: Roles and text are what users and assistive technology see, so tests break only when behaviour changes, not styling.
