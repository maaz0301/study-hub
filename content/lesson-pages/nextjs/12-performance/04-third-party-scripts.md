---
id: nextjs-third-party-scripts
topic: nextjs
part: performance
title: "Third-party scripts with next/script"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-code-splitting-dynamic-imports]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Analytics, chat widgets and ads are often slow. `next/script` lets you control when they load.

**Example:** load a chat widget with `strategy="lazyOnload"` so it does not delay the page.

## Key idea
Strategies: `beforeInteractive` (critical, rare), `afterInteractive` (default, after hydration starts), `lazyOnload` (when the browser is idle). `worker` is experimental and not for the App Router.

## Worked example
| Script | Strategy |
|---|---|
| consent manager that must run first | `beforeInteractive` |
| analytics | `afterInteractive` (default) |
| chat widget | `lazyOnload` |

## Code
```typescript
// app/layout.tsx (inside <body>)
import Script from 'next/script';

<Script src="https://widget.example.com/chat.js" strategy="lazyOnload" />
```

## Trade-offs
Third-party code is outside your control; delaying it protects your page speed. Delayed scripts may miss very early events, so choose per script.

## Mistakes
- Adding raw `<script>` tags in the head for every vendor.
- Using `beforeInteractive` for analytics, delaying the whole page.
- Loading the same script in several layouts.

## Self-check
Q: Which strategy is the default for `next/script`?
A: `afterInteractive`.
