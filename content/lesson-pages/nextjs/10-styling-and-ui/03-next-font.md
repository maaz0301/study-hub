---
id: nextjs-next-font
topic: nextjs
part: styling-and-ui
title: "Fonts with next/font"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-global-css-and-modules]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
`next/font` downloads and self-hosts fonts at build time, so there are no requests to Google at runtime and no layout jump when the font loads.

**Example:** `const inter = Inter({ subsets: ['latin'] })` and put `inter.className` on `<html>`.

## Key idea
Import Google fonts from `next/font/google` and your own files with `next/font/local`. Use the `variable` option to expose the font as a CSS variable for Tailwind or your CSS.

## Worked example
| Option | Effect |
|---|---|
| `subsets: ['latin']` | only the characters you need |
| `weight: ['400', '700']` | needed for non-variable fonts |
| `variable: '--font-sans'` | sets a CSS variable you can use anywhere |
| `display: 'swap'` | show fallback text while loading |

## Code
```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={inter.variable}><body>{children}</body></html>;
}
```

## Trade-offs
Better privacy and performance with almost no code. Fonts are fixed at build time, so switching font families at runtime needs several fonts loaded.

## Mistakes
- Adding a `<link>` to Google Fonts in the head as well, loading the font twice.
- Calling the font function inside a component; call it at module level.
- Loading many weights you never use.

## Self-check
Q: Does `next/font/google` make the browser contact Google at runtime?
A: No. The font files are downloaded at build time and served from your own site.
