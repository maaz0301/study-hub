---
id: ai-engineer-neural-networks-in-plain-words
topic: ai-engineer
part: ai-foundations
title: "Neural networks in plain words"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-train-test-and-overfitting]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
A neural network is many small calculators (**neurons**) in layers. Each neuron multiplies its inputs by **weights**, adds them up with a **bias**, and squashes the result with an **activation function**. The weights are what the network learns.

**Example:** two inputs, two weights, one output between 0 and 1.

## Key idea
A neuron computes `activation(sum(input x weight) + bias)`. Stack layers of them and the network can learn very complex patterns.

## Diagram
```text
inputs -> [neuron] -> [neuron] -> ... -> output
            ^ weights and bias are learned
```

## Worked example
| Part | Meaning |
|---|---|
| Input | numbers describing the example |
| Weight | how much each input matters (learned) |
| Bias | a learned shift |
| Activation | squashes the result (e.g. to 0 to 1) |
| Layer | a group of neurons |

## Code
```python
import math

def neuron(inputs, weights, bias):
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    return 1 / (1 + math.exp(-z))          # sigmoid: squashes z into 0..1

print(round(neuron([2.0, 1.0], [0.8, -0.5], 0.1), 3))   # 0.769
```

## Trade-offs
Networks learn patterns no human could write as rules, but they are hard to explain, need lots of data and compute, and can fail in surprising ways.

## Mistakes
- Thinking neurons are like brain cells in detail (it is only a loose idea).
- Believing deeper is always better.
- Forgetting the bias and activation.

## Self-check
Q: What does a single neuron compute?
A: A weighted sum of its inputs plus a bias, passed through an activation function.
