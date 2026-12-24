---
id: ai-engineer-agent-memory
topic: ai-engineer
part: tools-and-agents
title: "Agent memory: short-term and long-term"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-mcp-basics]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Short-term memory is the current conversation (the messages you send). Long-term memory is information saved between conversations, such as a user's preferences, stored outside the model.

**Example:** remember "the user prefers short answers" for next time.

## Key idea
The model remembers nothing by itself. You decide what to save, how to search it, and when to forget.

## Worked example
| Kind | Where it lives | Example |
|---|---|---|
| Short-term | the messages list | the last 10 turns |
| Long-term | a database or vector store | user prefers metric units |
| Summary | a short text | "discussed refund for order 123" |

## Code
```python
def remember(user_id, fact):
    store.save({"user": user_id, "fact": fact, "at": now()})   # scoped to one user

def recall(user_id, topic):
    return store.search(query=topic, filter={"user": user_id}, k=3)   # only that user's memories
```

## Trade-offs
Memory makes assistants feel personal but stores personal data: let users view and delete it, and never mix users.

## Mistakes
- Saving everything, including secrets.
- One user's memory leaking into another's.
- No way for users to delete memories.

## Self-check
Q: Does an LLM remember earlier chats by itself?
A: No. Memory is something your app builds: save facts outside the model and put the relevant ones into the prompt.
