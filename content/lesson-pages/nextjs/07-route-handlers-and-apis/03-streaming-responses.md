---
id: nextjs-streaming-responses
topic: nextjs
part: route-handlers-and-apis
title: "Streaming responses"
level: advanced
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-reading-the-request]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
A handler can send data in pieces as it becomes available, instead of waiting for the whole response.

**Example:** stream tokens from an AI model so the chat answer appears word by word.

## Key idea
Return a `Response` whose body is a `ReadableStream`. Each `enqueue` sends a chunk to the client immediately.

## Worked example
| Time | Server enqueues | Client has received |
|---|---|---|
| 0 ms | `"Hello"` | `Hello` |
| 200 ms | `" world"` | `Hello world` |
| 400 ms | close | full response |

## Code
```typescript
// app/api/stream/route.ts
export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (const word of ['Hello', ' streaming', ' world']) {
        controller.enqueue(encoder.encode(word));     // send this chunk now
        await new Promise((r) => setTimeout(r, 200));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
```

## Trade-offs
Users see progress quickly, which matters for AI and long reports. Some proxies buffer responses, and errors halfway through are harder to report because the status code was already sent.

## Mistakes
- Building the whole string first and then "streaming" it in one chunk.
- Forgetting to close the stream, leaving the request hanging.
- Not handling the client disconnecting, so the server keeps working for nobody.

## Self-check
Q: Why can you not change the status code after streaming starts?
A: The status and headers are sent with the first chunk; after that only the body continues.
