---
id: nextjs-static-metadata
topic: nextjs
part: seo-and-metadata
title: "Static metadata: title and description"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-layouts]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Export a `metadata` object from a layout or page to set the `<title>`, description and other head tags.

**Example:** `export const metadata = { title: 'About', description: 'Who we are' }`.

## Key idea
Metadata merges from the root layout down to the page. A `title.template` in the root layout such as `'%s | DevNotes'` formats every child page's title.

## Worked example
| File | Exports | Final `<title>` |
|---|---|---|
| `app/layout.tsx` | `title: { template: '%s | DevNotes', default: 'DevNotes' }` | `DevNotes` on `/` |
| `app/about/page.tsx` | `title: 'About'` | `About | DevNotes` |
| `app/blog/page.tsx` | nothing | `DevNotes` |

## Code
```typescript
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://devnotes.example.com'),   // makes relative URLs absolute
  title: { template: '%s | DevNotes', default: 'DevNotes' },
  description: 'Short notes for developers.',
};
```

## Trade-offs
Typed, merged metadata with no manual `<head>` editing. Only Server Components can export metadata.

## Mistakes
- Exporting `metadata` from a `'use client'` file.
- Hand-writing `<title>` tags in components.
- Forgetting `metadataBase`, so Open Graph image URLs are relative and break when shared.

## Self-check
Q: What does `title.template` in the root layout do?
A: It formats child page titles, replacing `%s` with each page's own title.
