---
id: ai-engineer-async-await-basics
topic: ai-engineer
part: python-for-ai
title: "async and await in five minutes"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-json-and-dicts]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Most of an AI app's time is spent waiting for network replies. `async` code lets one program start a call and do other work while it waits, then continue when the reply arrives.

**Example:** call the model three times at once instead of one after another.

## Key idea
`await` pauses only this task; `asyncio.gather` runs several awaits together. Never put slow blocking code inside `async def`.

## Worked example
| Style | 3 calls of 2 seconds each |
|---|---|
| One after another | about 6 seconds |
| With asyncio.gather | about 2 seconds |

## Code
```python
import asyncio, anthropic

client = anthropic.AsyncAnthropic()

async def ask(q):
    r = await client.messages.create(model="claude-sonnet-5-6", max_tokens=200,
        messages=[{"role": "user", "content": q}])
    return r.content[0].text

async def main():
    answers = await asyncio.gather(ask("What is RAG?"), ask("What is a token?"), ask("What is an agent?"))
    print(answers)

asyncio.run(main())
```

## Trade-offs
Running many calls at once is faster but can hit rate limits; limit concurrency (for example with a semaphore).

## Mistakes
- Using `time.sleep` or a blocking library inside `async def`.
- Forgetting `await`, so you get a coroutine object instead of a result.
- Starting hundreds of calls at once.

## Self-check
Q: What does `asyncio.gather` do?
A: It runs several awaitable tasks at the same time and returns all their results together.
