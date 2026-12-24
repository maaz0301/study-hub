---
id: ai-engineer-validate-input-and-output
topic: ai-engineer
part: serving-with-python
title: "Validate input and output with Pydantic"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-streaming-endpoint]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Pydantic checks that data has the right shape. Use it on what users send, and on what the model returns, so bad data is caught early.

**Example:** reject a question longer than 2,000 characters.

## Key idea
Validate at every boundary: user input, model output, tool arguments.

## Worked example
| Boundary | Check |
|---|---|
| User request | length, allowed fields |
| Model output | matches your schema |
| Tool arguments | types and allowed values |

## Code
```python
from pydantic import BaseModel, Field

class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)   # reject empty or huge input

class Ticket(BaseModel):
    category: str
    urgent: bool

Ticket.model_validate_json(model_text)   # raises an error if the shape is wrong
```

## Trade-offs
Strict validation prevents crashes and abuse, but you need a plan for failures: retry, a fallback answer, or an error message.

## Mistakes
- Trusting model output without validating it.
- No maximum length, so one request costs a fortune.
- Validating only types and not meaning (allowed values).

## Self-check
Q: Where should you validate data in an AI app?
A: At every boundary: user input, model output and tool arguments.
