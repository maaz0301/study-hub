---
id: ai-engineer-rag-failure-modes
topic: ai-engineer
part: rag-step-by-step
title: "Why RAG fails and how to fix it"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-citations-and-sources]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
When a RAG bot gives a bad answer, find which step failed: the right chunk was never indexed, the search did not rank it, the prompt ignored it, or the model made something up.

**Example:** the answer is in the manual, but a table was split in half, so retrieval missed it.

## Key idea
Debug in order: was the answer in the data? was it retrieved? was it in the prompt? did the model use it?

## Worked example
| Symptom | Likely cause | Fix |
|---|---|---|
| Right fact never appears | not indexed or bad parsing | fix ingestion, parse tables |
| Fact exists but not retrieved | weak search or chunks | hybrid search, better chunks, rerank |
| Retrieved but ignored | long noisy context | fewer chunks, clearer prompt |
| Made-up answer | no "not found" path | add the rule, check grounding |

## Code
```python
def debug(question, expected_source):
    chunks = search(question, k=5)
    print("retrieved:", [c["source"] for c in chunks])
    print("found expected source:", expected_source in [c["source"] for c in chunks])
```

## Trade-offs
Logging retrieved chunks for every answer costs storage but is the fastest way to debug and improve quality.

## Mistakes
- Changing the prompt when retrieval is the problem.
- Not logging what was retrieved.
- Judging quality from one or two examples.

## Self-check
Q: The bot gave a wrong answer. What do you check first?
A: Whether the right chunk was retrieved. If not, fix indexing or search; if yes, fix the prompt or the model step.
