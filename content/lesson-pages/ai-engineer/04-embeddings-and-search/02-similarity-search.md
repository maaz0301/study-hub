---
id: ai-engineer-similarity-search
topic: ai-engineer
part: embeddings-and-search
title: "Similarity search with cosine similarity"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-are-embeddings]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
To find the best match, embed the question and compare it with every stored vector. **Cosine similarity** scores how much two vectors point the same way: near 1 is very similar, near 0 is unrelated.

**Example:** the question vector is closest to the "forgot password" article.

## Key idea
Search = embed the query, score it against stored vectors, return the top few.

## Worked example
| Document | Similarity to "I cannot log in" |
|---|---|
| Reset your password | 0.82 |
| Update billing address | 0.21 |
| Export your data | 0.18 |

## Code
```python
import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

def top_k(query_vec, docs, k=3):
    scored = [(cosine(query_vec, d["vector"]), d["text"]) for d in docs]
    return sorted(scored, reverse=True)[:k]
```

## Trade-offs
Comparing against every vector is simple and exact but slow for millions of items; vector databases use approximate indexes to stay fast.

## Mistakes
- Using the score as a probability of being correct.
- Returning results with no minimum score.
- Forgetting to embed the query with the same model as the documents.

## Self-check
Q: What does a cosine similarity near 1 mean?
A: The two vectors point the same way, so the texts are very close in meaning.
