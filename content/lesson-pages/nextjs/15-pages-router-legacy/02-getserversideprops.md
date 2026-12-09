---
id: nextjs-getserversideprops
topic: nextjs
part: pages-router-legacy
title: "getServerSideProps"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-pages-router-overview]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`getServerSideProps` runs on the server for every request and passes its result to the page as props.

**Example:** a dashboard reads the user's session cookie and loads their data on each request.

## Key idea
It is the Pages Router's SSR. In the App Router, the same thing is an async Server Component that reads `cookies()` or uncached data.

## Worked example
| Request | `getServerSideProps` | Page |
|---|---|---|
| `/dashboard` | reads cookie, loads 3 orders | renders with `orders` prop |
| no session | returns `{ redirect: { destination: '/login', permanent: false } }` | not rendered |

## Code
```typescript
// pages/dashboard.tsx
import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async ({ req }) => {
  const user = await getUserFromCookie(req.headers.cookie);
  if (!user) return { redirect: { destination: '/login', permanent: false } };
  return { props: { orders: await getOrders(user.id) } };   // must be serializable
};

export default function Dashboard({ orders }: { orders: { id: number }[] }) {
  return <p>{orders.length} orders</p>;
}
```

## Trade-offs
Always fresh data but a server render for every request. The page and its JS ship to the browser either way.

## Mistakes
- Returning non-serializable values such as `Date` objects in props (convert to strings).
- Using it where data rarely changes; `getStaticProps` with revalidation is cheaper.
- Fetching your own API route from it instead of calling the function directly.

## Self-check
Q: What is the App Router equivalent of `getServerSideProps`?
A: An async Server Component that fetches data and reads request data (such as `cookies()`), which makes it dynamic.
