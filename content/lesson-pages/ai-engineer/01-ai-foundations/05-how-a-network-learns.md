---
id: ai-engineer-how-a-network-learns
topic: ai-engineer
part: ai-foundations
title: "How a network learns: loss and gradient descent"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-neural-networks-in-plain-words]
estimatedMinutes: 12
updatedAt: 2026-12-24
---

## Plain English
Learning means adjusting the weights to make predictions less wrong. A **loss** number measures how wrong the model is. **Gradient descent** nudges each weight a small step in the direction that lowers the loss, again and again.

**Example:** learn the rule `y = 2x` from three examples by tuning one weight.

## Key idea
Predict, measure the loss, nudge the weights downhill, repeat. **Backpropagation** is the method that works out each weight's nudge in a big network.

## Worked example
| Step | Weight w | Loss |
|---|---|---|
| 0 (start) | 0.000 | 28.0 |
| 1 | 0.933 | 5.31 |
| 2 | 1.431 | 1.51 |
| 3 | 1.697 | 0.43 |
| 5 | 1.914 | 0.035 |
| 200 | 2.000 | about 0 |

## Code
```python
xs, ys = [1, 2, 3], [2, 4, 6]        # the hidden rule is y = 2 * x
w, lr = 0.0, 0.05                    # start wrong; lr = learning rate (step size)

for step in range(200):
    # slope of the loss (mean squared error) with respect to w
    grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
    w -= lr * grad                   # step downhill

print(round(w, 3))                   # 2.0
```

## Trade-offs
A big learning rate learns fast but can overshoot; a tiny one is safe but slow. Real training does this for billions of weights on GPUs.

## Mistakes
- A learning rate so large the loss grows.
- Thinking the model "understands" rather than reduces a loss.
- Training only until it fits the training data perfectly.

## Self-check
Q: What does gradient descent do?
A: It repeatedly nudges the weights in the direction that lowers the loss, so predictions get less wrong.
