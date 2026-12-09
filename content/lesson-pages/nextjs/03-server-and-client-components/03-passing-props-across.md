---
id: nextjs-passing-props-across
topic: nextjs
part: server-and-client-components
title: "Passing props across the boundary"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-use-client-boundary]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A Server Component can render a Client Component and pass it props, but the props must be serializable: plain data that can be sent over the network.

**Example:** passing `{ id: 1, title: 'Hi' }` works; passing a normal function or a class instance does not.

## Key idea
Props crossing from server to client are serialized (like JSON, plus a few extras such as Dates, Maps and Promises). Functions cannot cross, except Server Actions.

## Worked example
| Prop value | Can cross to a Client Component? |
|---|---|
| string, number, boolean, null | yes |
| plain object or array | yes |
| `Date`, `Map`, `Set`, `Promise` | yes |
| a normal function `() => {}` | no |
| a Server Action (`'use server'` function) | yes |
| a database client or class instance | no |

## Code
```typescript
// app/page.tsx (server)
import { LikeButton } from '@/components/LikeButton';
import { likePost } from './actions';      // a Server Action: allowed as a prop

export default async function Page() {
  const post = await getPost(1);
  return <LikeButton initial={post.likes} onLike={likePost} />;   // plain number + action
}
```

## Trade-offs
Serialization keeps the server and client clearly separated. It also means you shape data before passing it (pick only the fields you need), which avoids leaking private fields.

## Mistakes
- Passing a whole database row with private fields (password hash, emails) to a client component.
- Passing an inline arrow function as `onClick` from a Server Component.
- Passing huge objects, which bloats the page payload.

## Self-check
Q: Why can a Server Action be passed as a prop when other functions cannot?
A: It is turned into a reference to a server endpoint; calling it in the browser sends a request to the server instead of running the function locally.
