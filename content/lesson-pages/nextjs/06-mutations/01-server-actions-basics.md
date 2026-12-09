---
id: nextjs-server-actions-basics
topic: nextjs
part: mutations
title: "Server Actions basics"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-passing-props-across]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A Server Action is an async function marked `'use server'` that runs on the server but can be called from a form or a client component.

**Example:** `<form action={createPost}>` sends the form to the server and runs `createPost` there, with no API route.

## Key idea
Next.js turns each action into a POST endpoint behind the scenes. The docs call these Server Functions; in forms and mutations they are Server Actions.

## Diagram
```text
browser: <form action={createPost}>  --POST-->  server: createPost(formData)
                                       <--      updated UI (RSC payload)
```

## Worked example
| Step | Where | What happens |
|---|---|---|
| 1 | browser | user submits the form |
| 2 | network | POST with the form data and an action id |
| 3 | server | `createPost(formData)` runs, writes to the DB |
| 4 | server | action calls `updateTag` or `redirect` |
| 5 | browser | page updates with fresh data |

## Code
```typescript
// app/posts/actions.ts
'use server';                               // every export in this file is a Server Action

export async function createPost(formData: FormData) {
  const title = String(formData.get('title') ?? '');
  await db.post.create({ data: { title } });
}

// app/posts/new/page.tsx
// <form action={createPost}><input name="title" /><button>Save</button></form>
```

## Trade-offs
No separate API layer, works without JavaScript (progressive enhancement) and is type-safe end to end. Actions are still public HTTP endpoints, so every one must check auth and validate input.

## Mistakes
- Trusting that an action can only be called from your form; anyone can POST to it.
- Returning secrets or whole database rows from an action.
- Using an action for reading data; use Server Components for reads.

## Self-check
Q: What does `'use server'` at the top of a file do?
A: It marks every exported async function in the file as a Server Action that clients can call.
