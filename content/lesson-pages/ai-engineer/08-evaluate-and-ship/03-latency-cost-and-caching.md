---
id: ai-engineer-latency-cost-and-caching
topic: ai-engineer
part: evaluate-and-ship
title: "Latency, cost and caching"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-measure-rag-quality]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Users notice slow answers and finance notices big bills. Cut both by using a smaller model where it passes your evals, shortening prompts, streaming, caching repeated prompt parts, and caching whole answers for repeated questions.

**Example:** a 3,000-token system prompt cached across all calls.

## Key idea
Measure first (tokens, time per call), then fix the biggest cost. Re-run your eval after every change.

## Worked example
| Lever | Helps |
|---|---|
| Smaller model for easy steps | cost and speed |
| Prompt caching | cost and speed on repeated prefixes |
| Streaming | perceived speed |
| Lower effort setting | cost and speed |
| Answer cache for repeated questions | cost and speed |

## Code
```python
# cache a long, stable system prompt (repeat calls read it cheaply)
system = [{"type": "text", "text": LONG_RULES, "cache_control": {"type": "ephemeral"}}]
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=500, system=system, messages=msgs)
print(r.usage)   # check input, output and cache token counts
```

## Trade-offs
Caching and smaller models save money but can return stale or weaker answers; protect quality with your eval set.

## Mistakes
- Optimising without measuring.
- Caching answers that depend on user-specific data.
- Changing the cached prefix on every call (so it never hits).

## Self-check
Q: What should you do before optimising cost?
A: Measure tokens and latency per request, find the biggest cost, and keep an eval set to protect quality.
