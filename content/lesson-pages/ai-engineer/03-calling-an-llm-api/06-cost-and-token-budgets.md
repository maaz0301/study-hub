---
id: ai-engineer-cost-and-token-budgets
topic: ai-engineer
part: calling-an-llm-api
title: "Cost: pricing, token budgets and caching"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-errors-retries-and-timeouts]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
You pay for input tokens and output tokens, and output usually costs more per token. Bigger models cost more. Cost per request = (input tokens x input price) + (output tokens x output price).

**Example:** a long system prompt repeated on every call can be most of your bill.

## Key idea
Measure tokens per request, cut what you do not need, pick the smallest model that passes your tests, and use prompt caching for repeated prefixes.

## Worked example
| Lever | Effect |
|---|---|
| Shorter prompt and history | fewer input tokens |
| Lower `max_tokens` | caps output cost |
| Smaller model for easy tasks | lower price per token |
| Prompt caching for repeated text | repeat input is much cheaper |
| Batch API for non-urgent work | discounted price |

## Code
```python
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=300, messages=msgs)
print(r.usage.input_tokens, r.usage.output_tokens)   # log these for every call

# cache a big, stable prefix so repeat calls are cheaper
system = [{"type": "text", "text": BIG_RULES, "cache_control": {"type": "ephemeral"}}]
```

## Trade-offs
Cheaper models and caching save money but need testing; always compare quality on your own examples, not on price alone.

## Mistakes
- Not logging token usage.
- Using the biggest model for every task.
- Letting history grow without limit.

## Self-check
Q: Name three ways to cut LLM cost.
A: Shorten prompts and history, use a smaller model where it passes tests, and cache repeated prompt parts (or batch non-urgent work).
