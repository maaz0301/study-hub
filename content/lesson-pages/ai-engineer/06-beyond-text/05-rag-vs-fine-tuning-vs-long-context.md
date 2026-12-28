---
id: ai-engineer-rag-vs-fine-tuning-vs-long-context
topic: ai-engineer
part: beyond-text
title: "RAG vs fine-tuning vs long context"
level: intermediate
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-fine-tuning-basics]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Three ways to use your own information: put it in a very long prompt, retrieve only what is needed (RAG), or train the model on it (fine-tuning).

**Example:** a 20-page policy fits in a prompt; 20,000 pages need retrieval.

## Key idea
Facts that change belong in RAG or the prompt. Behaviour and style (tone, format) are what fine-tuning is for.

## Worked example
| Need | Best fit |
|---|---|
| Small, stable document | put it in the prompt (cache it) |
| Large or changing knowledge | RAG |
| Consistent style or format at scale | fine-tuning (or good prompts first) |
| Needs sources for every claim | RAG |

## Code
```text
Decision order
1. Can good instructions + examples solve it?  -> prompt
2. Does it need your documents?                -> long context if small, RAG if large
3. Still wrong style/format at high volume?    -> consider fine-tuning
```

## Trade-offs
Long context is simplest but costs tokens every call; RAG is cheaper per call but needs a pipeline; fine-tuning needs data and upkeep and cannot easily "forget" old facts.

## Mistakes
- Fine-tuning to add facts that will change.
- Stuffing a whole library into every prompt.
- Skipping the "just prompt it better" step.

## Self-check
Q: Which approach fits fast-changing company knowledge?
A: RAG (or the prompt for small data), because you update the documents, not the model.
