---
id: ai-engineer-fastapi-endpoint-for-an-llm
topic: ai-engineer
part: serving-with-python
title: "A FastAPI endpoint for your LLM"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
FastAPI is a Python web framework. You put your model call behind an endpoint, so a website or app can call your server, which keeps the API key safe.

**Example:** `POST /chat` receives a question and returns an answer.

## Key idea
Never call the model from the browser with your key. Your backend is the safe middle layer: it checks the user, limits usage and calls the model.

## Worked example
| Layer | Job |
|---|---|
| Browser or app | shows the chat, sends the question to your API |
| Your FastAPI server | checks login, limits, builds the prompt, calls the model |
| LLM provider | generates the answer |

## Code
```python
from fastapi import FastAPI
from pydantic import BaseModel
import anthropic

app = FastAPI()
client = anthropic.AsyncAnthropic()   # async client for web servers

class ChatRequest(BaseModel):
    question: str

@app.post("/chat")
async def chat(req: ChatRequest):
    r = await client.messages.create(model="claude-sonnet-5-6", max_tokens=500,
        messages=[{"role": "user", "content": req.question}])
    return {"answer": r.content[0].text}
```

## Trade-offs
FastAPI is quick to write and validates input for you; for heavy traffic you also need rate limits, caching and several workers.

## Mistakes
- Putting the API key in front-end code.
- Using a blocking client inside `async def`, which freezes other requests.
- No limit on question length.

## Self-check
Q: Why call the model from your backend and not the browser?
A: The API key must stay secret, and the backend can check users, limit usage and filter content.
