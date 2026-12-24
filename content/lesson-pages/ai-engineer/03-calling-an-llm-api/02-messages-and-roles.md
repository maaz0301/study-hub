---
id: ai-engineer-messages-and-roles
topic: ai-engineer
part: calling-an-llm-api
title: "Messages, roles and conversation history"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-your-first-api-call]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A chat is a list of messages. Each message has a **role** (`user` or `assistant`) and content. The model has no memory between calls, so you send the history each time.

**Example:** to continue a chat you append the new question to the earlier messages.

## Key idea
The model is stateless: your code owns the conversation and decides what history to send.

## Worked example
| Turn | Role | Content |
|---|---|---|
| 1 | user | My name is Sara. |
| 2 | assistant | Nice to meet you, Sara. |
| 3 | user | What is my name? |

## Code
```python
history = []

def chat(user_text):
    history.append({"role": "user", "content": user_text})
    r = client.messages.create(model="claude-sonnet-5-6", max_tokens=300, messages=history)
    reply = r.content[0].text
    history.append({"role": "assistant", "content": reply})   # remember it
    return reply
```

## Trade-offs
Sending full history keeps answers coherent but grows cost every turn, so trim or summarise old turns.

## Mistakes
- Expecting the model to remember an earlier call.
- Never trimming history until it hits the limit.
- Mixing different users' messages in one list.

## Self-check
Q: Why must you resend earlier messages?
A: Because the API is stateless: the model only sees what is in the current request.
