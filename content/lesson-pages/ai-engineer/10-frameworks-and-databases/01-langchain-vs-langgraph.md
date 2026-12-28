---
id: ai-engineer-langchain-vs-langgraph
topic: ai-engineer
part: frameworks-and-databases
title: "LangChain vs LangGraph in plain words"
level: beginner
tags: [ai-engineer]
languages: [text]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
**LangChain** is a toolbox of parts for AI apps (model wrappers, prompts, retrievers, tools). **LangGraph** is for the flow: you draw your app as steps (nodes) and arrows (edges) over shared state, with loops, branches and pauses.

**Example:** "draft, check, fix, repeat" is a loop, so it fits a graph.

## Key idea
Plain code is fine for a simple chain. Reach for LangGraph when you need loops, branching, saved state or human approval.

## Worked example
| Need | Use |
|---|---|
| One prompt and one model call | plain SDK code |
| Reusable parts (retrievers, loaders) | LangChain pieces |
| Loop, branch, resume after a crash | LangGraph |
| Human approval in the middle | LangGraph |

## Code
```text
LangChain : prompt | model | parser         (a straight line)
LangGraph : draft -> check --ok--> done
                      \--bad--> fix --> check     (a loop)
```

## Trade-offs
Frameworks save time and give you patterns, but add concepts to learn and can hide what is really happening; know the plain API first.

## Mistakes
- Using a framework for a one-call app.
- Not learning the underlying API first.
- Mixing several frameworks with no reason.

## Self-check
Q: When is LangGraph worth using?
A: When the flow has loops, branches, saved state or human approval steps. For a straight line, plain code is enough.
