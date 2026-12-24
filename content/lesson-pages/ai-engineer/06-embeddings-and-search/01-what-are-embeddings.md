---
id: ai-engineer-what-are-embeddings
topic: ai-engineer
part: embeddings-and-search
title: "What are embeddings?"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
An embedding turns text into a list of numbers (a vector) so that texts with similar meaning get similar numbers. A computer can then measure "how close in meaning" two texts are.

**Example:** "cheap flights" and "low-cost airfare" end up close together; "cheap flights" and "banana bread" end up far apart.

## Key idea
Embeddings let you search by meaning, not by exact words.

## Diagram
```text
text -> embedding model -> [0.12, -0.80, 0.33, ...]   (hundreds or thousands of numbers)
```

## Worked example
| Text A | Text B | Close in meaning? |
|---|---|---|
| reset my password | I forgot my login | yes |
| reset my password | refund policy | no |
| car | automobile | yes |

## Code
```python
# an embeddings provider turns text into vectors (the exact call depends on the provider)
vectors = embed(["reset my password", "I forgot my login", "refund policy"])
print(len(vectors[0]))   # e.g. 1024 numbers per text
```

## Trade-offs
Embeddings find related meaning even with different words, but they can miss exact terms (a product code, a name), which is why many systems also use keyword search.

## Mistakes
- Mixing vectors from two different embedding models in one index.
- Assuming embeddings understand every language and domain equally.
- Embedding huge documents in one piece.

## Self-check
Q: What is an embedding in one sentence?
A: A list of numbers that represents the meaning of a piece of text, so similar texts have similar vectors.
