---
id: ai-engineer-streaming-endpoint
topic: ai-engineer
part: serving-with-python
title: "Stream the answer to the browser"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-fastapi-endpoint-for-an-llm]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
To show text as it is generated, your endpoint streams pieces to the browser (for example with Server-Sent Events) while reading the model stream.

**Example:** the chat window fills in word by word.

## Key idea
Read the model stream with `async for` and yield each piece in the SSE format `data: ...` followed by a blank line.

## Worked example
| Step | What happens |
|---|---|
| 1 | browser opens a request to /chat/stream |
| 2 | server reads model text pieces |
| 3 | server yields each piece as `data: piece` |
| 4 | server sends a final done event |

## Code
```python
from fastapi.responses import StreamingResponse

async def pieces(question):
    async with client.messages.stream(model="claude-sonnet-5-6", max_tokens=500,
            messages=[{"role": "user", "content": question}]) as stream:
        async for text in stream.text_stream:
            yield f"data: {text}\n\n"          # SSE format
    yield "data: [DONE]\n\n"

@app.get("/chat/stream")
async def chat_stream(q: str):
    return StreamingResponse(pieces(q), media_type="text/event-stream")
```

## Trade-offs
Streaming feels fast but you must handle early disconnects (stop generating to save money) and errors in the middle of a reply.

## Mistakes
- Forgetting the blank line that ends each SSE event.
- Not stopping generation when the user leaves.
- Buffering by a proxy so nothing streams.

## Self-check
Q: What format do Server-Sent Events use for each piece?
A: A line starting with `data: ` followed by the text and a blank line.
