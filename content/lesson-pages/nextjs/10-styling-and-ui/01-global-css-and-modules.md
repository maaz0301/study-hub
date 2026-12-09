---
id: nextjs-global-css-and-modules
topic: nextjs
part: styling-and-ui
title: "Global CSS and CSS Modules"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-folder-tour]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Global CSS applies to the whole app and is imported once in the root layout. CSS Modules (`*.module.css`) scope class names to one component.

**Example:** `Button.module.css` with `.primary` becomes a unique class like `Button_primary__x1y2`, so it cannot clash with another `.primary`.

## Key idea
Import global styles in `app/layout.tsx`; import a `.module.css` file in a component and use `styles.className`.

## Worked example
| File | Import where | Effect |
|---|---|---|
| `app/globals.css` | root layout | every page |
| `Button.module.css` | `Button.tsx` | only elements using `styles.x` |
| a second global file | any layout | also global; order of imports matters |

## Code
```typescript
// components/Button.tsx
import styles from './Button.module.css';      // .primary { background: #22c55e; }

export function Button({ children }: { children: React.ReactNode }) {
  return <button className={styles.primary}>{children}</button>;   // scoped class name
}
```

## Trade-offs
Modules prevent naming clashes with plain CSS. Utility frameworks like Tailwind avoid writing CSS files at all; many projects use both.

## Mistakes
- Importing global CSS inside many components, making the order unpredictable.
- Writing `className="primary"` instead of `className={styles.primary}`.
- Targeting global elements (`h1 {}`) inside a module file, which is not scoped.

## Self-check
Q: What does a CSS Module do to class names?
A: It renames them to unique names at build time so they only apply where imported.
