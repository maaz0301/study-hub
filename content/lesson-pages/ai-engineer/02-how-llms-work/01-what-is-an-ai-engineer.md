---
id: ai-engineer-what-is-an-ai-engineer
topic: ai-engineer
part: how-llms-work
title: "What an AI engineer does"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
An AI engineer builds software that uses large language models (LLMs) as a part: chatbots, search over documents, assistants that use tools. You mostly do not train models. You call them through an API and build the code, data and checks around them.

**Example:** a support bot that reads your help articles and answers customer questions is an AI-engineering project.

## Key idea
The model is one component. The job is the system around it: the right data, clear instructions, safe tools, and tests that show it works.

## Diagram
```text
user question -> your code -> (find facts) -> prompt -> LLM -> answer -> checks -> user
```

## Worked example
| Task | Who does it |
|---|---|
| Train a new model | ML researchers (rare job) |
| Call a model and design the prompt | AI engineer |
| Connect it to your documents (RAG) | AI engineer |
| Serve it with an API, test it, watch cost | AI engineer + backend |

## Code
```python
# the smallest "AI app": send text in, get text out
answer = ask_model("Explain what an API is in one sentence.")
print(answer)
```

## Trade-offs
Using a hosted model is fast to start and needs no GPUs, but you pay per use, depend on a provider, and must handle wrong answers yourself.

## Mistakes
- Thinking the job is "prompting only": most time goes to data, testing and reliability.
- Treating the model as a database of true facts.
- Skipping backend basics (APIs, auth, logging).

## Self-check
Q: Do AI engineers usually train models?
A: No. They mostly use existing models through an API and build the application, data pipeline, tools and evaluation around them.
