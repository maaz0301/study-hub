---
id: nextjs-self-hosting-docker
topic: nextjs
part: environment-config-and-deployment
title: "Self-hosting with Node or Docker"
level: intermediate
tags: [nextjs]
languages: [dockerfile]
prerequisites: [nextjs-deploy-on-vercel]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
You can run Next.js on your own server with `next build` and `next start`, or package it in a Docker image. The docs say Node.js servers and Docker support all Next.js features.

**Example:** with `output: 'standalone'`, the build creates `.next/standalone` with a small `server.js` you run with `node`.

## Key idea
Standalone output copies only the files needed at runtime. It does not copy `public/` and `.next/static`; copy them in yourself or serve them from a CDN.

## Worked example
| Step | Command or file |
|---|---|
| config | `output: 'standalone'` |
| build | `next build` creates `.next/standalone` |
| copy assets | `public` and `.next/static` next to `server.js` |
| run | `node .next/standalone/server.js` (port 3000) |

## Code
```dockerfile
# Dockerfile (sketch)
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
CMD ["node", "server.js"]
```

## Trade-offs
Full control and no platform lock-in, but you handle scaling, TLS, logs and caching storage yourself. With several instances, the cache must be shared (the docs cover custom cache handlers).

## Mistakes
- Forgetting to copy `public` and `.next/static`, so CSS and images 404.
- Running `next dev` in production.
- Scaling to many containers without a shared cache, so revalidation only updates one of them.

## Self-check
Q: Which two folders does standalone output not include by default?
A: `public` and `.next/static`.
