---
id: ai-engineer-send-the-tool-result-back
topic: ai-engineer
part: tools-and-agents
title: "Send the tool result back"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-is-tool-calling]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
After you run the tool, you add two messages: the model's tool request (as the assistant) and your result (a `tool_result` block matched by id). Then call the model again.

**Example:** the result "15 degrees, partly cloudy" goes back, and the model writes a friendly answer.

## Key idea
Match each `tool_result` to its `tool_use` id, and return errors as results too so the model can recover.

## Worked example
| Message | Role | Content |
|---|---|---|
| question | user | What is the weather in Paris? |
| tool request | assistant | tool_use: get_weather(Paris) |
| tool result | user | tool_result: 15 degrees, partly cloudy |
| final answer | assistant | It is 15 degrees and partly cloudy in Paris. |

## Code
```python
messages += [
    {"role": "assistant", "content": response.content},   # the model's tool request
    {"role": "user", "content": [
        {"type": "tool_result", "tool_use_id": call.id, "content": result}   # same id
    ]},
]
final = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, tools=tools, messages=messages)
print(final.content[0].text)
```

## Trade-offs
Returning errors as text ("city not found") lets the model retry or explain, instead of crashing the whole request.

## Mistakes
- Using the wrong `tool_use_id`.
- Forgetting to send the assistant's tool request first.
- Returning huge raw results that waste tokens.

## Self-check
Q: How does the model know which call a result belongs to?
A: By the `tool_use_id`: the result block repeats the id of the tool request.
