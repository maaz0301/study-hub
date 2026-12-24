---
id: ai-engineer-json-and-dicts
topic: ai-engineer
part: python-for-ai
title: "JSON and dictionaries"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-env-vars-and-secrets]
estimatedMinutes: 6
updatedAt: 2026-12-24
---

## Plain English
LLM APIs send and receive **JSON**, which Python holds as dictionaries and lists. You will constantly turn text into data (`json.loads`) and data into text (`json.dumps`).

**Example:** a tool call's arguments arrive as a dictionary.

## Key idea
Know the pair: `json.loads` (text to Python) and `json.dumps` (Python to text), and always handle bad JSON.

## Worked example
| Python | JSON text |
|---|---|
| {"a": 1} | {"a": 1} |
| True / None | true / null |
| list | array |

## Code
```python
import json

text = '{"name": "Sara", "tags": ["ai", "python"]}'
data = json.loads(text)          # text -> dict
print(data["tags"][0])           # ai

try:
    json.loads("not json")
except json.JSONDecodeError:
    print("bad JSON, retry or fall back")

print(json.dumps(data, indent=2))   # dict -> text
```

## Trade-offs
Dictionaries are flexible but easy to get wrong (typos in keys); validate with Pydantic when the shape matters.

## Mistakes
- Calling `json.loads` on a dictionary.
- Not catching decode errors on model output.
- Using `data["key"]` on optional fields instead of `.get`.

## Self-check
Q: How do you turn a JSON string into a Python dictionary?
A: With `json.loads(text)`. Use `json.dumps(data)` for the other direction.
