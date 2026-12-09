---
id: nextjs-csr-ssr-ssg-isr
topic: nextjs
part: rendering-strategies
title: "CSR, SSR, SSG and ISR in plain words"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-server-components-default]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
These four names describe *when* the HTML for a page is made: in the browser (CSR), on the server for each request (SSR), once at build time (SSG), or at build time and then refreshed every so often (ISR).

**Example:** a marketing page can be built once; a shopping cart must be rendered per request.

## Key idea
In the App Router you rarely pick these by name. A route is static (built ahead, like SSG or ISR) unless it uses request data or uncached data, which makes it dynamic (like SSR).

## Diagram
```text
CSR   request -> empty HTML -> JS downloads -> fetch -> render in browser
SSR   request -> server renders HTML with data -> browser
SSG   build -> HTML saved -> every request gets the same HTML
ISR   build -> HTML saved -> after N seconds, rebuilt in the background
```

## Worked example
| Page | Data changes | Best fit | App Router way |
|---|---|---|---|
| About us | almost never | SSG | static by default |
| Blog post | a few times a day | ISR | `'use cache'` + `cacheLife('hours')` |
| Your orders | per user, per request | SSR | reads `cookies()`: dynamic |
| Live chart widget | every second | CSR | a Client Component that polls |

## Code
```typescript
// A static page (SSG-like): no request data, no uncached data
export default function About() {
  return <p>We started in 2020.</p>;   // built once at `next build`
}
```

## Trade-offs
Static is fastest and cheapest (served from a CDN) but can be stale. Dynamic is always fresh but costs server time on every request. Most apps mix both, page by page.

## Mistakes
- Making every page dynamic because one small part needs fresh data.
- Using CSR (`useEffect` + fetch) for data that could be rendered on the server.
- Thinking ISR means "slow": users get the cached page instantly while it refreshes in the background.

## Self-check
Q: Which strategy fits a product page whose price changes twice a day?
A: ISR-style caching: serve a cached page and revalidate it on a timer or when the price changes.
