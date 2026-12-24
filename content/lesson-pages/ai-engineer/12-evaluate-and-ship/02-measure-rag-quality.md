---
id: ai-engineer-measure-rag-quality
topic: ai-engineer
part: evaluate-and-ship
title: "Measure retrieval and answer quality"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-why-evaluation-matters]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Score the two halves separately. **Retrieval:** was the right chunk in the top results (recall@k)? **Generation:** is the answer faithful to the retrieved text and does it address the question?

**Example:** retrieval found the policy page (good), but the answer misquoted it (generation problem).

## Key idea
Separate scores tell you which part to fix.

## Worked example
| Measure | Question it answers |
|---|---|
| Recall@k | is the right chunk in the top k? |
| Faithfulness | is every claim supported by the context? |
| Answer relevance | does it answer what was asked? |
| Refusal accuracy | does it say "not found" when it should? |

## Code
```python
def recall_at_k(tests, k=5):
    hits = 0
    for t in tests:
        found = [c["source"] for c in search(t["q"], k=k)]
        hits += t["source"] in found
    return hits / len(tests)
```

## Trade-offs
Using an LLM as a judge scales your checking but needs calibration against human labels, or it will confidently grade wrong.

## Mistakes
- One overall score that hides where it fails.
- Never including questions with no answer in the data.
- Trusting an LLM judge without checking it against people.

## Self-check
Q: Why measure retrieval and generation separately?
A: So you know whether to fix search and chunking or the prompt and model step.
