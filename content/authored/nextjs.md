---
cards: all
---

# Start here

## How this topic is organised

This topic teaches **Next.js 16.5** (released 2 December 2026) with the **App Router**. Every API and file name was checked against the official docs at [nextjs.org/docs](https://nextjs.org/docs) on 9 December 2026. Next.js changes quickly: if something here disagrees with the docs, trust the docs.

You should already know JavaScript, React basics (components, props, state, hooks) and HTTP basics (requests, status codes, headers). Each lesson has the same blocks: Plain English, Key idea, an optional diagram, a worked example, code, trade-offs, common mistakes and a self-check question.

Parts 1-8 are the core. Parts 9-14 make an app production-ready. Part 15 covers the older Pages Router, which many existing projects still use. Part 16 is a capstone that ties it together.

| What changed recently | Where it is taught |
|---|---|
| `middleware.ts` is now `proxy.ts` (Next.js 16) | Part 8 |
| `params`, `searchParams`, `cookies()` and `headers()` are async | Parts 2 and 5 |
| `fetch` is not cached by default; caching is opt-in with `'use cache'` | Part 5 |
| Partial Prerendering is part of `cacheComponents` | Part 4 |
| `revalidateTag(tag, profile)` needs a second argument; `updateTag` is new | Parts 5 and 6 |
| `next lint` is removed; run ESLint or Biome directly | Part 14 |

# Introduction

What Next.js adds to React, how to create a project, the folders you get and the commands you run.

# Routing

How folders and files under `app/` become URLs, layouts, loading and error screens, and how users move between pages.

# Server and Client Components

Which code runs on the server, which runs in the browser, and how to pass data across the line between them.

# Rendering strategies

Static, dynamic, streaming and partial prerendering: when each page is rendered and how to choose.

# Data fetching and caching

Fetching data in Server Components, what is cached and for how long, and how to refresh it.

# Mutations

Changing data with Server Actions: forms, pending states, validation, optimistic updates and security.

# Route Handlers and APIs

Building HTTP endpoints with `route.ts`, and when to use them instead of Server Actions or a separate backend.

# Proxy (formerly Middleware)

Running code before a request reaches a page: redirects, rewrites, headers and simple auth gates.

# Authentication and authorization

Sessions, cookies, Auth.js, and checking permissions in the right places.

# Styling and UI

Global CSS, CSS Modules, Tailwind, fonts, images and dark mode.

# SEO and metadata

Titles, descriptions, Open Graph images, sitemaps, robots and structured data.

# Performance

Smaller bundles, faster images and fonts, streaming and third-party scripts.

# Environment, config and deployment

Environment variables, `next.config.ts`, Vercel, self-hosting with Node or Docker, and output modes.

# Testing and tooling

Unit, component and end-to-end tests, linting and typed routes.

# Pages Router (legacy)

The older `pages/` router: what each API does and how it maps to the App Router.

# Capstone: DevNotes

Build a small blog with auth, Markdown posts in a database, comments through Server Actions and cached public pages.
