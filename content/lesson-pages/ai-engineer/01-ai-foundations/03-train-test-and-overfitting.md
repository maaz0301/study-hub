---
id: ai-engineer-train-test-and-overfitting
topic: ai-engineer
part: ai-foundations
title: "Training, testing and overfitting"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-is-machine-learning]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
You teach a model with **training** data and check it with **test** data it has never seen. A model that just memorises the training data does great there and badly on new data. That is **overfitting**.

**Example:** a student who memorises past exam answers but fails a new question.

## Key idea
Never judge a model on the data it learned from. Always keep a separate test set.

## Worked example
| Model | Training accuracy | Test accuracy | Verdict |
|---|---|---|---|
| Memoriser (remembers answers) | 100% | 33% | overfit |
| Simple rule (hours > 4) | 100% | 100% | generalises |

## Code
```python
train = [(1, 0), (2, 0), (3, 0), (5, 1), (6, 1)]
test  = [(4, 0), (7, 1), (9, 1)]            # never used for learning

memory = dict(train)
memoriser = lambda h: memory.get(h, 0)       # remembers training answers, guesses 0 otherwise
rule = lambda h: int(h > 4)

acc = lambda f, d: sum(f(h) == y for h, y in d) / len(d)
print(acc(memoriser, train), acc(memoriser, test))   # 1.0 0.33  (overfit)
print(acc(rule, train), acc(rule, test))             # 1.0 1.0   (generalises)
```

## Trade-offs
Bigger, more flexible models can fit more patterns but overfit more easily; simpler models generalise better on small data.

## Mistakes
- Testing on the training data.
- Tuning settings repeatedly against the test set.
- Celebrating 100% training accuracy.

## Self-check
Q: What is overfitting?
A: When a model memorises its training data so it scores well there but badly on new data.
