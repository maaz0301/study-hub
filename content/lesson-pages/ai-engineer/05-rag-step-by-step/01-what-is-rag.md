---
id: ai-engineer-what-is-rag
topic: ai-engineer
part: rag-step-by-step
title: "What is RAG and why use it?"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
RAG (retrieval-augmented generation) means: find the relevant pieces of your own documents first, put them in the prompt, then let the model answer using them.

**Example:** a bot answers "What is our refund window?" by reading your policy page, not by guessing.

## Key idea
RAG gives the model facts it was never trained on (private, new or changing data) and lets you show sources.

## Diagram
```text
question -> search your documents -> top chunks -> prompt = chunks + question -> model -> answer + sources
```

## Worked example
| Need | RAG? |
|---|---|
| Answer from company documents | yes |
| Up-to-date information | yes (re-index when it changes) |
| Change the model's writing style | no, use prompting or fine-tuning |
| Teach a new skill | usually no |

## Code
```python
def answer(question):
    chunks = search(question, k=5)                       # 1. retrieve
    context = "\n\n".join(c["text"] for c in chunks)       # 2. build context
    prompt = f"Use only this context.\n\n{context}\n\nQuestion: {question}"
    return ask_model(prompt)                              # 3. generate
```

## Trade-offs
RAG is cheaper and easier to update than retraining, but answers are only as good as retrieval: if the right chunk is not found, the model cannot use it.

## Mistakes
- Blaming the model when retrieval was the problem.
- Indexing messy text with no cleaning.
- Having no way to say "not in the documents".

## Self-check
Q: Why use RAG instead of fine-tuning for company knowledge?
A: It is cheaper, easy to update (re-index the documents) and can show sources, while fine-tuning bakes in fixed knowledge.
