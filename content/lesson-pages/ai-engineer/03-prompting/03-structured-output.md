---
id: ai-engineer-structured-output
topic: ai-engineer
part: prompting
title: "Get structured output (JSON)"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-few-shot-examples]
estimatedMinutes: 12
updatedAt: 2026-12-24
---

## Plain English
When code reads the answer, free text is fragile. Structured output makes the model return JSON that follows a schema you define.

**Example:** pull name, email and plan out of a sales email into a typed object.

## Key idea
Define the shape with a schema (a Pydantic model in Python) and let the API enforce it, instead of asking nicely and parsing text by hand.

## Worked example
| Field | Type |
|---|---|
| name | string |
| email | string |
| plan_interest | string |
| demo_requested | true/false |

## Code
```python
from pydantic import BaseModel

class ContactInfo(BaseModel):
    name: str
    email: str
    plan_interest: str
    demo_requested: bool

response = client.messages.parse(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Extract the details: John Smith (john@example.com) wants the Enterprise plan and a demo next Tuesday."}],
    output_format=ContactInfo,   # the SDK sends the schema and validates the reply
)
print(response.parsed_output)   # ContactInfo(name='John Smith', ...)
```

## Trade-offs
Schemas make output safe to parse, but they do not check that values are true. Still validate business rules (is the email real? is the amount allowed?).

## Mistakes
- Parsing JSON from free text with regular expressions.
- Not checking the stop reason: a cut-off reply can be incomplete.
- Using a dictionary type with unknown keys in the schema (list every key).

## Self-check
Q: Does a schema guarantee the values are correct?
A: No. It guarantees the shape (fields and types). You still check that the values make sense.
