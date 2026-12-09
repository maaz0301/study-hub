---
id: nextjs-tailwind
topic: nextjs
part: styling-and-ui
title: "Tailwind CSS"
level: beginner
tags: [nextjs]
languages: [css]
prerequisites: [nextjs-global-css-and-modules]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Tailwind lets you style with small utility classes in your JSX, such as `p-4 rounded-xl bg-green-600`. New projects created with the defaults already include it.

**Example:** `<button className="rounded-full bg-green-600 px-4 py-2 text-white">Save</button>`.

## Key idea
Tailwind v4 is set up with one line, `@import "tailwindcss";`, in your global CSS plus its PostCSS plugin. It generates only the classes you use.

## Worked example
| Class | Means |
|---|---|
| `p-4` | padding 1rem |
| `rounded-xl` | large rounded corners |
| `md:flex` | `display: flex` from the medium breakpoint up |
| `dark:bg-zinc-900` | background in dark mode |

## Code
```css
/* app/globals.css */
@import "tailwindcss";

/* your own tokens can sit next to it */
:root { --brand: #22c55e; }
```

## Trade-offs
Fast to build and consistent spacing and colours, with tiny CSS output. Long class lists can hurt readability; extract components for repeated patterns.

## Mistakes
- Building class names with string concatenation (`bg-${color}-500`), which Tailwind cannot detect.
- Copying a v3 `tailwind.config.js` setup into a v4 project without checking the docs.
- Fighting Tailwind with lots of custom CSS instead of extending its theme.

## Self-check
Q: Why does `bg-${color}-500` often fail with Tailwind?
A: Tailwind scans source files for complete class names; a class built at runtime never appears in the source, so it is not generated.
