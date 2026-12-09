---
id: nextjs-typescript-setup
topic: nextjs
part: introduction
title: "TypeScript setup"
level: beginner
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-folder-tour]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Next.js supports TypeScript out of the box. New projects get a `tsconfig.json` and `.tsx` files; it needs TypeScript 5.1 or newer.

**Example:** renaming a file to `.tsx` and running `next dev` is enough; Next.js fills in the config it needs.

## Key idea
Next.js generates route-aware types, such as `PageProps<'/blog/[slug]'>`, when you run `next dev`, `next build` or `next typegen`, so your page props are typed from your folders.

## Worked example
| Piece | Purpose |
|---|---|
| `tsconfig.json` | compiler options and the `@/*` path alias |
| `next-env.d.ts` | Next.js types; generated, do not edit |
| `PageProps<'/blog/[slug]'>` | typed `params` and `searchParams` for that route |
| `typedRoutes: true` | checks `href` strings in `<Link>` |

## Code
```typescript
// app/blog/[slug]/page.tsx: params are typed from the folder name
export default async function Page(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params;   // params is a Promise in Next.js 15+
  return <h1>Post: {slug}</h1>;
}
```

## Trade-offs
Types catch wrong props and broken links before runtime. The generated helpers only exist after `next dev`, `next build` or `next typegen` has run, so CI should run one of them before `tsc`.

## Mistakes
- Editing `next-env.d.ts`; it is regenerated.
- Typing `params` as a plain object; it is a Promise and must be awaited.
- Running `tsc` in CI before types are generated, then blaming the helpers for not existing.

## Self-check
Q: Where does `PageProps` come from?
A: It is a global helper type that Next.js generates from your routes during `next dev`, `next build` or `next typegen`.
