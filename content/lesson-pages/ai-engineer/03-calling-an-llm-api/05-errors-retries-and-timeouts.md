---
id: ai-engineer-errors-retries-and-timeouts
topic: ai-engineer
part: calling-an-llm-api
title: "Errors, retries and timeouts"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-streaming-responses]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
API calls fail: rate limits, overloaded servers, network drops. Good code retries the ones that may work next time, waits longer each try, and gives up cleanly.

**Example:** retry after 1s, 2s, 4s, then show a friendly error.

## Key idea
Retry temporary errors (rate limit, server busy, timeout) with growing waits. Do not retry errors caused by your request (bad input, bad key).

## Worked example
| Error type | Retry? |
|---|---|
| Rate limit (too many requests) | yes, after waiting |
| Server error or overloaded | yes |
| Timeout | yes, a few times |
| Invalid request or bad key | no, fix the code |

## Code
```python
import time, random

def call_with_retry(make_call, tries=4):
    for attempt in range(tries):
        try:
            return make_call()
        except TemporaryError:                # your wrapper for retryable errors
            if attempt == tries - 1:
                raise
            time.sleep(2 ** attempt + random.random())   # 1s, 2s, 4s ... plus jitter
```

## Trade-offs
More retries raise success rate but add delay and load; cap tries and total time. Most SDKs already retry a few times by default, so check before adding your own.

## Mistakes
- Retrying forever.
- Retrying non-temporary errors.
- No timeout, so one stuck call blocks users.

## Self-check
Q: Which errors should you retry?
A: Temporary ones such as rate limits, overloads and timeouts, with growing waits. Not invalid requests.
