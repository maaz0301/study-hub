---
id: ai-engineer-hallucinations
topic: ai-engineer
part: how-llms-work
title: "Hallucinations and why they happen"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-temperature-and-sampling]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A hallucination is an answer that sounds right but is made up, such as a book, a function or a law that does not exist. It happens because the model produces likely text, not checked facts.

**Example:** asked for a source, it invents a plausible title and author.

## Key idea
You cannot remove hallucinations by asking nicely. You reduce them by giving the model real facts (RAG), letting it use tools, requiring sources, and checking the output.

## Worked example
| Cause | Fix |
|---|---|
| Fact not in the model | Retrieve it and put it in the prompt |
| Needs exact maths or data | Give it a tool or code to run |
| Vague question | Ask for a clear, narrow answer |
| No way to say "I do not know" | Allow and reward that answer |

## Code
```python
prompt = f"""Answer using ONLY the context below.
If the answer is not in the context, reply exactly: I don't know.

Context:
{context}

Question: {question}"""
```

## Trade-offs
Strict "only use the context" rules cut made-up answers but can make the bot refuse more often, so measure both.

## Mistakes
- Trusting citations without opening them.
- Having no "I do not know" path.
- Testing only easy questions.

## Self-check
Q: Name two ways to reduce hallucinations.
A: Give the model the real facts (retrieval) or tools, and check or require sources in the output.
