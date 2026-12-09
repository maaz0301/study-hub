---
id: nextjs-pending-state
topic: nextjs
part: mutations
title: "Pending state with useFormStatus"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-forms-and-useactionstate]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`useFormStatus` lets a component inside a form know whether that form is being submitted.

**Example:** a reusable `SubmitButton` that disables itself and says "Saving…" in any form.

## Key idea
`useFormStatus` comes from `react-dom` and must be called in a component rendered *inside* the `<form>`. It reports the status of its parent form only.

## Worked example
| Where `useFormStatus` is called | `pending` while submitting |
|---|---|
| in `SubmitButton` inside the form | true |
| in the component that renders the `<form>` | always false |
| in a button of a different form | false |

## Code
```typescript
// components/SubmitButton.tsx
'use client';
import { useFormStatus } from 'react-dom';

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();       // status of the parent <form>
  return <button type="submit" disabled={pending}>{pending ? 'Saving…' : children}</button>;
}
```

## Trade-offs
A reusable button keeps forms consistent. If you already use `useActionState`, its `pending` value may be enough without a separate component.

## Mistakes
- Calling `useFormStatus` in the same component that renders the `<form>`.
- Importing it from `react` instead of `react-dom`.
- Not disabling the button, so users double-submit.

## Self-check
Q: Why does `useFormStatus` always return `pending: false` in the component that renders the form?
A: It reads the status of a parent form, and that component is outside (above) the form element.
