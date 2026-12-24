---
id: ai-engineer-the-agent-loop
topic: ai-engineer
part: tools-and-agents
title: "The agent loop"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-send-the-tool-result-back]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
An agent is a loop: the model decides, calls a tool, sees the result, decides again, until it can answer. Your code repeats the call-tool-send-result steps until the model stops asking for tools.

**Example:** "Find the cheapest flight and email it to me" needs several tool calls in a row.

## Key idea
Loop until `stop_reason` is not `tool_use`, with a hard limit on steps so a confused agent cannot run forever.

## Diagram
```text
think -> call tool -> read result -> think -> ... -> final answer
```

## Worked example
| Turn | Model does | Your code does |
|---|---|---|
| 1 | asks for search_flights | runs it |
| 2 | asks for send_email | asks the user, then runs it |
| 3 | writes a final answer | stops the loop |

## Code
```python
MAX_STEPS = 8
for step in range(MAX_STEPS):                       # hard limit
    r = client.messages.create(model="claude-sonnet-5-6", max_tokens=2048, tools=tools, messages=messages)
    if r.stop_reason != "tool_use":
        break                                       # final answer reached
    messages.append({"role": "assistant", "content": r.content})
    results = [{"type": "tool_result", "tool_use_id": b.id, "content": run_tool(b.name, b.input)}
               for b in r.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": results})
```

## Trade-offs
Agents solve open-ended tasks but are slower, costlier and less predictable than a fixed workflow. Use a plain workflow when the steps are known.

## Mistakes
- No step limit or cost limit.
- Using an agent where a fixed chain of steps would do.
- No logging, so failures cannot be traced.

## Self-check
Q: When should you NOT use an agent?
A: When the steps are known in advance. A fixed workflow is faster, cheaper and easier to test.
