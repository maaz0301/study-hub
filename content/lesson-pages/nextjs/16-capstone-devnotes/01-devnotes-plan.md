---
id: nextjs-devnotes-plan
topic: nextjs
part: capstone-devnotes
title: "DevNotes: the plan and data model"
level: intermediate
tags: [nextjs]
languages: [plaintext]
prerequisites: [nextjs-data-access-layer, nextjs-use-cache-directive]
estimatedMinutes: 20
updatedAt: 2026-12-09
---

## Plain English
The capstone is DevNotes: a small blog where signed-in authors write Markdown posts, readers comment, public pages are cached and the author dashboard is server-rendered.

**Example:** `/` lists posts, `/blog/[slug]` shows one, `/dashboard` lists the author's drafts.

## Key idea
Plan routes and data first. Public pages are cached and tagged; personal pages are dynamic; every write goes through a Server Action that checks the session.

## Diagram
```text
app/
  (public)/page.tsx                 cached list   tag: posts
  (public)/blog/[slug]/page.tsx     cached post   tag: post-<slug>
  (app)/dashboard/page.tsx          dynamic, per author
  (app)/dashboard/new/page.tsx      form -> createPost action
  api/auth/[...nextauth]/route.ts   sign-in
```

## Worked example
| Table | Fields |
|---|---|
| `User` | id, name, email, role |
| `Post` | id, slug, title, markdown, published, authorId, updatedAt |
| `Comment` | id, postId, authorId, body, createdAt |
| `Session` | id, userId, expiresAt (or Auth.js tables) |

## Code
```plaintext
// prisma/schema.prisma (excerpt)
model Post {
  id        Int       @id @default(autoincrement())
  slug      String    @unique
  title     String
  markdown  String
  published Boolean   @default(false)
  author    User      @relation(fields: [authorId], references: [id])
  authorId  Int
  comments  Comment[]
  updatedAt DateTime  @updatedAt
}
```

## Trade-offs
A clear plan prevents mixing cached and personal data. Prisma is used here as an example; any database client works the same way.

## Mistakes
- Starting with UI before deciding which pages are cached.
- Storing rendered HTML instead of Markdown, which makes editing hard.
- Forgetting a unique slug, so two posts collide.

## Self-check
Q: Which DevNotes pages should be dynamic, and why?
A: The dashboard pages, because they depend on the signed-in author; public post pages are the same for everyone and can be cached.
