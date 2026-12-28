---
id: ai-engineer-transformers-and-attention
topic: ai-engineer
part: ai-foundations
title: "Transformers and attention"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-how-a-network-learns]
estimatedMinutes: 12
updatedAt: 2026-12-24
---

## Plain English
A **transformer** is the network design behind modern LLMs. Its key trick is **attention**: when processing one word, the model looks at all the other words and decides how much each one matters.

**Example:** in "The cat sat because it was tired", attention helps connect "it" to "cat".

## Key idea
Attention = for each token, score every other token, turn the scores into weights that sum to 1 (softmax), and take a weighted mix of their information.

## Diagram
```text
query ("it") compares with keys of all tokens -> weights (softmax) -> mix of the values -> new meaning of "it"
```

## Worked example
| Token | Score vs the query | Weight after softmax |
|---|---|---|
| A | 1.0 | 0.51 |
| B | 0.0 | 0.19 |
| C | 0.5 | 0.31 |

## Code
```python
import math

def softmax(scores):
    exps = [math.exp(s) for s in scores]
    total = sum(exps)
    return [e / total for e in exps]            # weights that add up to 1

query  = [1.0, 0.0]
keys   = [[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]]
values = [[10.0, 0.0], [0.0, 10.0], [5.0, 5.0]]

scores  = [sum(q * k for q, k in zip(query, key)) for key in keys]   # [1.0, 0.0, 0.5]
weights = softmax(scores)                                              # [0.51, 0.19, 0.31]
out = [sum(w * v[i] for w, v in zip(weights, values)) for i in range(2)]
print([round(o, 2) for o in out])               # [6.6, 3.4]  (mostly token A)
```

## Trade-offs
Attention lets models use context from anywhere in the input, but its cost grows quickly with input length, which is one reason long contexts are expensive.

## Mistakes
- Thinking attention is the same as human attention.
- Forgetting that tokens, not words, are what it processes.
- Believing transformers read text strictly left to right (they compare all tokens).

## Self-check
Q: What does attention do in a transformer?
A: For each token it scores all other tokens, turns the scores into weights, and mixes their information, so the model uses the most relevant context.
