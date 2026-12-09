---
id: nextjs-dark-mode-no-flicker
topic: nextjs
part: styling-and-ui
title: "Dark mode without a flash"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-common-boundary-errors]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
If the theme is chosen in React after the page loads, users see a flash of the wrong theme. Set it before the first paint instead.

**Example:** a tiny inline script in `<head>` reads the saved theme from `localStorage` and sets `data-theme` on `<html>` before anything is drawn.

## Key idea
The server does not know the saved theme, so a small blocking script must apply it. Add `suppressHydrationWarning` to `<html>` because that script changes an attribute React rendered.

## Worked example
| Step | Without script | With script |
|---|---|---|
| HTML arrives | light (default) | script sets `data-theme="dark"` |
| first paint | light flash | dark |
| React hydrates | switches to dark | already dark |

## Code
```typescript
// app/layout.tsx
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>   {/* the script changes data-theme before React runs */}
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
```

## Trade-offs
A few hundred bytes of inline script remove the flash entirely. Libraries such as next-themes package the same idea; storing the theme in a cookie lets the server render it directly.

## Mistakes
- Setting the theme in `useEffect`, which always flashes.
- Adding `suppressHydrationWarning` to the whole tree instead of only `<html>`.
- Forgetting `try/catch`; `localStorage` can throw in some browsers.

## Self-check
Q: Why can the server not render the right theme from `localStorage`?
A: `localStorage` only exists in the browser; the server never sees it (a cookie would be needed instead).
