---
id: ai-engineer-hybrid-search-and-reranking
topic: ai-engineer
part: embeddings-and-search
title: "Hybrid search and reranking"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-vector-databases]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Vector search matches meaning; keyword search (BM25) matches exact words. **Hybrid search** uses both and merges the results. A **reranker** then re-scores the top results with a slower, more accurate model.

**Example:** the exact error code "E-4021" is found by keywords; "app will not open" is found by meaning.

## Key idea
Fetch wide and cheap (hybrid, top 50), then narrow with a reranker (top 5).

## Worked example
| Step | Job |
|---|---|
| Vector search | finds similar meaning |
| Keyword search | finds exact terms and codes |
| Merge | combine and remove duplicates |
| Rerank | pick the best 5 to send to the model |

## Code
```python
candidates = merge(vector_search(q, k=30), keyword_search(q, k=30))
best = reranker.rank(query=q, documents=candidates)[:5]   # slower but more accurate
```

## Trade-offs
Reranking improves quality but adds delay and cost per query; add it when you measure poor results, not by default.

## Mistakes
- Sending all 50 candidates to the model instead of the best few.
- Using hybrid search without measuring if it helped.
- Ignoring exact-match needs such as ids and codes.

## Self-check
Q: Why combine keyword and vector search?
A: Vector search finds meaning; keyword search finds exact terms such as ids and codes. Together they cover both.
