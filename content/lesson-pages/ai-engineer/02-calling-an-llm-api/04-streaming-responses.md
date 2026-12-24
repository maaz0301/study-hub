---
id: ai-engineer-streaming-responses
topic: ai-engineer
part: calling-an-llm-api
title: "Streaming: show text as it is written"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-system-prompts]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Without streaming you wait until the whole reply is ready. With streaming the API sends pieces as they are generated, so users see words appear.

**Example:** a chat UI that types the answer live.

## Key idea
Streaming does not make the model faster, it makes the app feel faster because the first words arrive almost at once.

## Worked example
|  | No streaming | Streaming |
|---|---|---|
| First text shown | after the full reply | after about a second |
| Code | one call | loop over pieces |
| Good for | batch jobs | chat screens |

## Code
```python
with client.messages.stream(
    model="claude-sonnet-5-6",
    max_tokens=500,
    messages=[{"role": "user", "content": "Tell me about tokens."}],
) as stream:
    for text in stream.text_stream:   # pieces of the reply
        print(text, end="", flush=True)
```

## Trade-offs
Streaming gives a better feel but more code: you must handle disconnects, partial text and errors halfway through.

## Mistakes
- Parsing JSON before the stream has finished.
- Not handling a closed connection.
- Streaming when the result feeds a machine, not a person.

## Self-check
Q: Does streaming reduce total generation time?
A: No. It reduces the time to the first visible text, so the app feels faster.
