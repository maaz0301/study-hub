---
id: ai-engineer-choosing-a-model
topic: ai-engineer
part: beyond-text
title: "Choosing a model"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-batch-processing]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Providers offer several models: bigger ones are smarter and slower and cost more; smaller ones are fast and cheap. You pick per task, not once for everything.

**Example:** a small model to route and label, a larger one to write the final answer.

## Key idea
Start with a mid-size model, build your test set, then try smaller (cheaper) and larger (smarter) and pick by results, cost and speed.

## Worked example
| Task | Usually |
|---|---|
| Classify, extract, route | small, fast model |
| Chat, writing, RAG answers | mid-size model |
| Hard reasoning, long agent tasks | largest model, higher effort |

## Code
```python
MODELS = {"router": "claude-haiku-5-5", "answer": "claude-sonnet-5-6"}   # check the models page for current names

label = ask(MODELS["router"], f"Is this a billing question? yes/no: {q}")
if label.startswith("yes"):
    reply = ask(MODELS["answer"], q)
```

## Trade-offs
Using two models adds code but can cut cost and latency a lot. Re-test when new models appear: names and prices change often.

## Mistakes
- Choosing by brand or price without testing.
- Hard-coding model names in many places.
- Never re-checking when newer models are released.

## Self-check
Q: How should you choose between a small and a large model?
A: Test both on your own examples and compare quality, cost and speed. Use small models for easy steps and large ones where they measurably help.
