---
id: ai-engineer-retrieve-and-build-the-prompt
topic: ai-engineer
part: rag-step-by-step
title: "Retrieve, then build the prompt"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-chunking-documents]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Retrieval returns the best few chunks. You paste them into the prompt with clear labels, tell the model to use only them, and ask for the source of each claim.

**Example:** label chunks [1], [2], [3] so the answer can say "(see [2])".

## Key idea
Fewer, better chunks beat many mediocre ones. Label them, and give the model a way to say "not found".

## Worked example
| Prompt part | Purpose |
|---|---|
| Rules | use only the context, cite sources, say I don't know |
| Context | numbered chunks with source names |
| Question | what the user asked |

## Code
```python
def build_prompt(question, chunks):
    context = "\n\n".join(f"[{i+1}] ({c['source']}) {c['text']}" for i, c in enumerate(chunks))
    return f"""Answer using ONLY the numbered context. Cite sources like [1].
If the answer is not in the context, say "I could not find that."

Context:
{context}

Question: {question}"""
```

## Trade-offs
More context can improve recall but raises cost and can distract the model. Start with 3 to 5 chunks and measure.

## Mistakes
- Pasting chunks with no source labels.
- Putting the question before a huge context with no reminder.
- Not telling the model what to do when nothing relevant was found.

## Self-check
Q: What should the prompt do when retrieval finds nothing useful?
A: Tell the model to say it could not find the answer instead of guessing.
