---
id: nextjs-deploy-on-vercel
topic: nextjs
part: environment-config-and-deployment
title: "Deploying on Vercel and preview deployments"
level: beginner
tags: [nextjs]
languages: [bash]
prerequisites: [nextjs-next-config]
estimatedMinutes: 10
updatedAt: 2026-12-09
---

## Plain English
Vercel (the company behind Next.js) deploys a Git repository automatically: each push to the main branch goes live, and each pull request gets its own preview URL.

**Example:** open a PR and share the preview link with a teammate before merging.

## Key idea
Connect the repo, set environment variables per environment (Production, Preview, Development), and every push builds and deploys. Previews let you test real deployments before production.

## Worked example
| Event | Result |
|---|---|
| push to `main` | production deployment |
| open a PR | preview URL, comment on the PR |
| push to the PR | preview updated |
| roll back | promote a previous deployment |

## Code
```bash
# Deploy from the command line (optional; Git integration does this automatically)
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## Trade-offs
The quickest path with all features supported and no servers to manage. You depend on one platform and its pricing; self-hosting is the alternative.

## Mistakes
- Forgetting to add environment variables to the Preview environment, so previews crash.
- Using the production database in previews.
- Testing only in dev and finding build errors at deploy time.

## Self-check
Q: What does a preview deployment give you?
A: A real, shareable deployment of a branch or PR to test before it reaches production.
