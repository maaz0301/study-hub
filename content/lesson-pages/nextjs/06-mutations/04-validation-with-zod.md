---
id: nextjs-validation-with-zod
topic: nextjs
part: mutations
title: "Validating input with zod"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-forms-and-useactionstate]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Never trust form data. Check it on the server inside the action before using it, for example with the `zod` library.

**Example:** reject a title shorter than 3 or longer than 120 characters and return a friendly message.

## Key idea
Parse `FormData` with a schema using `safeParse`. On failure, return the errors to the form; on success, use the typed, cleaned data.

## Worked example
| Input title | `safeParse` result | Action returns |
|---|---|---|
| `"Hi"` | fails min(3) | `{ error: 'Title must be 3-120 characters' }` |
| `"Hello world"` | success | saves, then redirects |
| field missing | fails (not a string) | error message |

## Code
```typescript
// app/posts/actions.ts
'use server';
import { z } from 'zod';

const schema = z.object({ title: z.string().trim().min(3).max(120) });

export async function createPost(prev: { error: string | null }, formData: FormData) {
  const parsed = schema.safeParse({ title: formData.get('title') });
  if (!parsed.success) return { error: 'Title must be 3-120 characters' };
  await db.post.create({ data: parsed.data });     // typed and trimmed
  return { error: null };
}
```

## Trade-offs
Server validation is required for security; client-side checks (`required`, `minLength`) are only for convenience. Sharing one schema between client and server avoids duplicate rules.

## Mistakes
- Validating only in the browser.
- Using `parse` (which throws) and showing users a raw error page.
- Passing `Object.fromEntries(formData)` straight into the database.

## Self-check
Q: Why is HTML `required` on an input not enough?
A: Anyone can send a POST to the action directly, skipping the browser's checks, so the server must validate too.
