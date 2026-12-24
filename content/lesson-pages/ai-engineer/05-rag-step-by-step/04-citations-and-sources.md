---
id: ai-engineer-citations-and-sources
topic: ai-engineer
part: rag-step-by-step
title: "Citations: show where the answer came from"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-retrieve-and-build-the-prompt]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A good RAG answer points to its sources, so users can check it. You keep each chunk's source with it and ask the model to cite which chunks it used.

**Example:** "Refunds are allowed within 30 days [1]" with [1] linking to the policy page.

## Key idea
Citations build trust and make wrong answers easy to catch. Always keep the source id through the whole pipeline.

## Worked example
| Answer sentence | Citation |
|---|---|
| Refunds are allowed within 30 days. | [1] refund-policy |
| Shipping takes 3 to 5 days. | [3] shipping-faq |

## Code
```python
import re

def used_sources(answer, chunks):
    ids = {int(n) for n in re.findall(r"\[(\d+)\]", answer)}   # find [1], [2] ...
    return [chunks[i - 1]["source"] for i in sorted(ids) if 0 < i <= len(chunks)]
```

## Trade-offs
Citations from the model can still be wrong (it may cite a chunk that does not support the claim), so spot-check or verify automatically.

## Mistakes
- Trusting a citation without checking the chunk supports the claim.
- Dropping the source when chunks are merged.
- Showing source ids users cannot open.

## Self-check
Q: Why must the source travel with each chunk?
A: So the answer can cite it and a person can open and verify the original document.
