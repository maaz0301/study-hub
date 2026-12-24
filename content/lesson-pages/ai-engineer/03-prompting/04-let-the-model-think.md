---
id: ai-engineer-let-the-model-think
topic: ai-engineer
part: prompting
title: "Reasoning: let the model think first"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-structured-output]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
For multi-step problems, answers improve when the model works through the steps before the final answer. Current Claude models decide for themselves how much to think (adaptive thinking), and you steer it with the `effort` setting: `low`, `medium`, `high` and above.

**Example:** a word problem about prices and discounts.

## Key idea
Give hard problems more effort (maths, planning, tricky logic) and simple ones less, because thinking adds delay and tokens. Thinking tokens count toward `max_tokens`, so leave room.

## Worked example
| Task | Effort |
|---|---|
| Classify a short review | low |
| Plan a 5-step migration | medium or high |
| Multi-step calculation | high (or use a code tool) |
| Rephrase a sentence | low |

## Code
```python
response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=4096,                       # thinking counts toward this limit
    output_config={"effort": "medium"},   # low | medium | high | xhigh | max
    messages=[{"role": "user", "content": "A shirt costs $40 with 25% off, plus 10% tax. What is the final price?"}],
)
print(response.content[-1].text)   # the last block is the final answer
```

## Trade-offs
Higher effort raises accuracy on hard tasks but costs more tokens and time. Test a few levels on your own examples; the default level differs between models.

## Mistakes
- Setting the highest effort for every request.
- Setting a small `max_tokens` so thinking uses it all before the answer.
- Using reasoning where a calculator tool would be exact.

## Self-check
Q: How do you control how much a current Claude model thinks?
A: With the `effort` setting (`output_config.effort`). Higher effort for hard problems, lower for simple ones.
