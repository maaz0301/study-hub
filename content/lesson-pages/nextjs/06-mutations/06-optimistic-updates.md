---
id: nextjs-optimistic-updates
topic: nextjs
part: mutations
title: "Optimistic updates with useOptimistic"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-forms-and-useactionstate]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
An optimistic update shows the result right away, before the server confirms it, then settles to the real data.

**Example:** a new comment appears instantly in the list while it is being saved.

## Key idea
`const [optimistic, addOptimistic] = useOptimistic(state, (current, newItem) => next)`. Call `addOptimistic` when the action starts; when the action finishes and the real data arrives, React drops the optimistic value.

## Worked example
| Time | Real comments | Shown |
|---|---|---|
| before | `[A, B]` | `[A, B]` |
| user sends C | `[A, B]` | `[A, B, C (sending…)]` |
| server saves C, page revalidates | `[A, B, C]` | `[A, B, C]` |
| server fails | `[A, B]` | `[A, B]` (C disappears; show an error) |

## Code
```typescript
'use client';
import { useOptimistic } from 'react';
import { addComment } from './actions';

export function Comments({ comments }: { comments: { id: string; text: string }[] }) {
  const [shown, addShown] = useOptimistic(comments, (cur, text: string) => [...cur, { id: 'temp', text }]);
  async function send(formData: FormData) {
    addShown(String(formData.get('text')));   // show it immediately
    await addComment(formData);               // server saves and revalidates
  }
  return (
    <form action={send}>
      <ul>{shown.map((c) => <li key={c.id}>{c.text}</li>)}</ul>
      <input name="text" /><button>Send</button>
    </form>
  );
}
```

## Trade-offs
The UI feels instant. If the server rejects the change, the item vanishes, so tell the user what happened instead of failing silently.

## Mistakes
- Using optimistic updates for risky actions like payments, where users must see the real result.
- Forgetting to revalidate in the action, so the real list never includes the new item.
- Using the temporary id as a permanent key.

## Self-check
Q: What happens to the optimistic value when the action finishes?
A: React discards it and shows the real state passed in from the server.
