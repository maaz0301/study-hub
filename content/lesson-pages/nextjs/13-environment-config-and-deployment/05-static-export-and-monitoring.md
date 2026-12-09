---
id: nextjs-static-export-and-monitoring
topic: nextjs
part: environment-config-and-deployment
title: "Static export and monitoring"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-self-hosting-docker]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
`output: 'export'` turns the app into plain static files you can host anywhere, but without server features. For server apps, add monitoring with an `instrumentation.ts` file.

**Example:** a documentation site can be exported; an app with logins cannot.

## Key idea
Static export drops anything that needs a server at request time: proxy, Server Actions, dynamic rendering, cookies, image optimisation by default. `instrumentation.ts` runs `register()` once at server start and can report errors with `onRequestError`.

## Worked example
| Feature | `output: 'export'` | Node / Vercel |
|---|---|---|
| static pages | yes | yes |
| Server Actions | no | yes |
| proxy | no | yes |
| cookies / per-user pages | no | yes |
| `instrumentation.ts` | no server to run it | yes |

## Code
```typescript
// instrumentation.ts (project root): runs when the server starts
export async function register() {
  // start your tracing or error-reporting SDK here
}

export async function onRequestError(error: unknown, request: { path: string; method: string }) {
  console.error('Request failed', request.method, request.path, error);   // send to your logging service
}
```

## Trade-offs
Static export is the cheapest hosting but loses most of what makes Next.js special. Monitoring costs a little setup and saves hours when production breaks.

## Mistakes
- Choosing static export and then adding features that need a server.
- Having no error reporting in production.
- Logging full request bodies, including passwords.

## Self-check
Q: Can a site built with `output: 'export'` use Server Actions?
A: No. There is no server at request time to run them.
