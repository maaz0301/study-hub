---
id: ai-engineer-safety-and-monitoring
topic: ai-engineer
part: evaluate-and-ship
title: "Safety, logging and monitoring"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-latency-cost-and-caching]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
After launch, watch what really happens: log requests (without secrets), track errors, cost and user feedback, and review bad answers. Add safety checks for harmful content and personal data.

**Example:** a dashboard of thumbs-down answers per day.

## Key idea
Production is the best test set. Log, review and feed failures back into your eval set.

## Worked example
| Monitor | Why |
|---|---|
| Errors and timeouts | reliability |
| Tokens and cost per user | budget |
| Thumbs up/down and escalations | quality |
| Flagged or refused requests | safety |
| Latency percentiles | user experience |

## Code
```python
log.info({"user": user.id, "question_len": len(q), "sources": sources,
          "input_tokens": r.usage.input_tokens, "output_tokens": r.usage.output_tokens,
          "latency_ms": ms})   # no secrets, no raw personal data
```

## Trade-offs
More logging helps debugging but stores user data; keep only what you need and set retention limits.

## Mistakes
- Logging full prompts with personal data.
- No way for users to report a bad answer.
- Never turning real failures into new test cases.

## Self-check
Q: How do production failures improve your system?
A: You add them to your eval set, so the same mistake is caught automatically next time.
