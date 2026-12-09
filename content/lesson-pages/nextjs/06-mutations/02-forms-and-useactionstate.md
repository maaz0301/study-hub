---
id: nextjs-forms-and-useactionstate
topic: nextjs
part: mutations
title: "Forms with useActionState"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-actions-basics]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
`useActionState` connects a form to a Server Action and gives you the action's last result, so you can show messages and errors.

**Example:** after submit, show "Title is too short" returned by the action.

## Key idea
`const [state, formAction, pending] = useActionState(action, initialState)`. The action receives the previous state first, then the form data, and its return value becomes the new `state`.

## Worked example
| Step | `state` | `pending` |
|---|---|---|
| page loads | `{ error: null }` | false |
| user submits "Hi" | `{ error: null }` | true |
| action returns `{ error: 'Too short' }` | `{ error: 'Too short' }` | false |
| user submits a good title | ... | true, then the action redirects |

## Code
```typescript
// app/posts/new/form.tsx
'use client';
import { useActionState } from 'react';
import { createPost } from '../actions';   // (prevState, formData) => Promise<{ error: string | null }>

export function NewPostForm() {
  const [state, formAction, pending] = useActionState(createPost, { error: null });
  return (
    <form action={formAction}>
      <input name="title" required />
      {state.error && <p role="alert">{state.error}</p>}
      <button disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
    </form>
  );
}
```

## Trade-offs
You get server validation messages and a pending flag with very little code. The action's signature changes (it receives `prevState` first), which surprises people converting a plain action.

## Mistakes
- Importing `useActionState` from `react-dom`; it comes from `react`.
- Forgetting that the action now receives `(prevState, formData)`.
- Using it in a Server Component; it is a hook, so the form must be a Client Component.

## Self-check
Q: What are the two arguments a Server Action receives when used with `useActionState`?
A: The previous state, then the `FormData`.
