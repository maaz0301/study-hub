---
id: ai-engineer-single-agent-or-many
topic: ai-engineer
part: tools-and-agents
title: "One agent or several?"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-guardrails-and-human-approval]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
You can use one agent with many tools, or several specialised agents (a planner, a researcher, a writer) that pass work to each other.

**Example:** a research report: one agent searches, another writes, a third checks the facts.

## Key idea
Start with one agent. Add more only when a single prompt becomes too long, tools too many, or roles clearly separate.

## Worked example
| Situation | Choose |
|---|---|
| Few tools, one goal | single agent |
| Many unrelated tools | split by role |
| Need independent checking | separate reviewer agent |
| Steps are fixed | plain workflow, no agent |

## Code
```python
# a simple multi-step workflow with separate roles
draft = researcher(question)       # finds facts
review = checker(draft)            # looks for unsupported claims
final = writer(draft, review)      # writes the answer
```

## Trade-offs
More agents give clearer roles but add cost, delay and more places to fail. Measure whether the extra agents really improve results.

## Mistakes
- Using many agents because it sounds advanced.
- No clear contract for what each agent returns.
- No tracing across agents.

## Self-check
Q: When is a multi-agent design justified?
A: When one agent's prompt or toolset has become too large or the roles clearly separate, and measurements show it helps.
