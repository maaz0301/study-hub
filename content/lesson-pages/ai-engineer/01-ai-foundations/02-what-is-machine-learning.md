---
id: ai-engineer-what-is-machine-learning
topic: ai-engineer
part: ai-foundations
title: "What is machine learning?"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-ai-learning-roadmap]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Normal programming: you write the rules. **Machine learning**: you give examples and the computer finds the rules itself.

**Example:** from a few students' study hours and pass/fail results, the program finds the pass mark.

## Key idea
ML = learning a rule from examples. **Supervised** learning has correct answers (labels); **unsupervised** learning finds groups with no labels.

## Worked example
| Kind | Data | Example |
|---|---|---|
| Supervised | inputs with correct answers | hours studied -> passed? |
| Unsupervised | inputs only | group customers by behaviour |
| Self-supervised | the data labels itself | predict the next word (how LLMs start) |

## Code
```python
data = [(1, 0), (2, 0), (3, 0), (5, 1), (6, 1), (8, 1)]   # (hours studied, passed?)

best_t, best_correct = None, -1
for t in [x + 0.5 for x in range(0, 10)]:             # try each possible pass mark
    correct = sum((h > t) == bool(y) for h, y in data)
    if correct > best_correct:
        best_t, best_correct = t, correct

print(best_t, best_correct)    # 3.5 6   -> the learned rule: pass if hours > 3.5
print(4 > best_t)              # True: a student with 4 hours is predicted to pass
```

## Trade-offs
Learning from examples handles rules too messy to write by hand, but the result is only as good as the examples you give.

## Mistakes
- Thinking ML always needs millions of rows (simple problems do not).
- Using it when a plain rule would do.
- Ignoring bad or biased examples.

## Self-check
Q: What is the difference between normal programming and machine learning?
A: In normal programming you write the rules. In machine learning you give examples and the computer learns the rules.
