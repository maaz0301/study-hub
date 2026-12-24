---
id: ai-engineer-a-first-langgraph
topic: ai-engineer
part: frameworks-and-databases
title: "A first LangGraph in 20 lines"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-langchain-vs-langgraph]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
A LangGraph app has a **state** (a dictionary that flows through), **nodes** (functions that read and update it) and **edges** (which node runs next).

**Example:** write a draft, then check it, with the result stored in the state.

## Key idea
Each node returns only the pieces of state it changes. `compile()` turns the drawing into something you can run.

## Worked example
| Part | Role |
|---|---|
| State | shared data, e.g. question and draft |
| Node | a function: state in, updates out |
| Edge | what runs next |
| START / END | where the run begins and stops |

## Code
```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    draft: str

def write(state: State):
    return {"draft": f"Answer to: {state['question']}"}   # return only what changes

graph = StateGraph(State)
graph.add_node("write", write)
graph.add_edge(START, "write")
graph.add_edge("write", END)
app = graph.compile()

print(app.invoke({"question": "What is RAG?"}))
```

## Trade-offs
The graph style makes flow explicit and testable, but is more code than a simple function for simple jobs. Check the LangGraph docs, as the API changes between versions.

## Mistakes
- Returning the whole state instead of the changes.
- Forgetting an edge to END, so the run never finishes.
- Copying old tutorials without checking the current version.

## Self-check
Q: What do the three basic parts of a LangGraph app do?
A: State holds the shared data, nodes are functions that update it, and edges decide which node runs next.
