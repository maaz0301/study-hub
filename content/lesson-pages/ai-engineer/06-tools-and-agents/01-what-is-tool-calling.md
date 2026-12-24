---
id: ai-engineer-what-is-tool-calling
topic: ai-engineer
part: tools-and-agents
title: "Tool calling: letting the model use your functions"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
A model cannot check the weather or your database by itself. With tool calling you describe functions it may use. The model replies with "call this function with these arguments", your code runs it and sends the result back.

**Example:** a `get_weather(location)` function.

## Key idea
The model asks; your code does. You stay in control of what actually runs.

## Diagram
```text
user -> model: "I need get_weather(Paris)" -> your code runs it -> result -> model -> final answer
```

## Worked example
| Step | Who | What |
|---|---|---|
| 1 | you | send tools + question |
| 2 | model | replies with a tool_use block (name + arguments) |
| 3 | you | run the function |
| 4 | you | send a tool_result back |
| 5 | model | writes the final answer |

## Code
```python
tools = [{
    "name": "get_weather",
    "description": "Get the current weather for a city.",
    "input_schema": {"type": "object", "properties": {"location": {"type": "string"}}, "required": ["location"]},
}]

response = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, tools=tools,
    messages=[{"role": "user", "content": "What is the weather in Paris?"}])

call = next(b for b in response.content if b.type == "tool_use")   # name and arguments
result = get_weather(**call.input)                                  # you run it
```

## Trade-offs
Tools make the model useful and accurate (real data, real actions) but add risk: every tool is something the model might call wrongly.

## Mistakes
- Vague tool descriptions, so the model picks the wrong tool.
- Trusting tool arguments without validating them.
- Giving powerful tools (delete, pay) with no approval step.

## Self-check
Q: Who actually runs a tool when the model "calls" it?
A: Your code. The model only returns the tool name and arguments; you run the function and send back the result.
