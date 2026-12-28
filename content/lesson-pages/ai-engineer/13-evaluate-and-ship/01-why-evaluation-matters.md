---
id: ai-engineer-why-evaluation-matters
topic: ai-engineer
part: evaluate-and-ship
title: "Evaluation: how do you know it works?"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
AI answers vary, so you cannot just "try it a few times". An evaluation (eval) is a fixed set of example questions with expected answers or rules that you run after every change and score.

**Example:** 50 real support questions with the correct source page for each.

## Key idea
No evaluation means no way to tell if a change helped or broke something. Start with 20 to 50 real examples.

## Worked example
| Question | Expected | Pass? |
|---|---|---|
| What is the refund window? | 30 days (refund-policy) | yes |
| How do I export data? | Settings > Export (data-guide) | no, wrong source |

## Code
```python
tests = [
    {"q": "What is the refund window?", "must_contain": "30 days", "source": "refund-policy"},
]
passed = 0
for t in tests:
    out = answer(t["q"])
    ok = t["must_contain"] in out["text"] and t["source"] in out["sources"]
    passed += ok
print(f"{passed}/{len(tests)} passed")
```

## Trade-offs
Building a good test set takes effort, but it is the cheapest way to move fast safely and to compare models, prompts and settings.

## Mistakes
- Judging quality from two or three lucky examples.
- Using only easy questions.
- Changing prompts with no before-and-after score.

## Self-check
Q: What is the minimum you need to evaluate an AI feature?
A: A fixed set of real example inputs with expected outputs or rules, run and scored after every change.
