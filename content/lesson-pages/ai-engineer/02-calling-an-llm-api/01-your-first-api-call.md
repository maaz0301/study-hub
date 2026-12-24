---
id: ai-engineer-your-first-api-call
topic: ai-engineer
part: calling-an-llm-api
title: "Your first API call"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
You send an HTTP request with your key, a model name and your messages. The service sends back the model's reply. An SDK (a small library) hides the HTTP details.

**Example:** the Python SDK turns this into one function call.

## Key idea
A call has three essentials: which model, how long the reply may be (`max_tokens`), and the list of messages.

## Worked example
| Field | Meaning |
|---|---|
| model | which model answers |
| max_tokens | upper limit for the reply |
| messages | the conversation so far |
| api key | read from an environment variable |

## Code
```python
import anthropic

client = anthropic.Anthropic()   # reads ANTHROPIC_API_KEY from the environment

response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=300,
    messages=[{"role": "user", "content": "Explain an API in one sentence."}],
)
print(response.content[0].text)   # the reply text
```

## Trade-offs
Check the models page for current names and prices before you pick one; larger models are smarter but slower and cost more.

## Mistakes
- Hard-coding the API key in source code.
- Forgetting `max_tokens`, which is required.
- Printing the whole response object instead of reading `content`.

## Self-check
Q: Where should the API key live?
A: In an environment variable or a secrets manager, never in source code or the browser.
