---
id: ai-engineer-system-prompts
topic: ai-engineer
part: calling-an-llm-api
title: "System prompts: setting the rules"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-messages-and-roles]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A **system prompt** gives the model its role, tone and rules for the whole conversation, separate from the user's messages.

**Example:** "You are a polite support agent for Acme. Answer in two sentences. Never promise refunds."

## Key idea
Put stable instructions in the system prompt and the changing question in the user message. Keep it short, specific and testable.

## Worked example
| Put in system prompt | Put in user message |
|---|---|
| Role and tone | The actual question |
| Output format | Document text to read |
| Safety rules | Per-request details |

## Code
```python
response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=300,
    system="You are a support agent for Acme. Reply in two short sentences.",
    messages=[{"role": "user", "content": "How do I reset my password?"}],
)
```

## Trade-offs
A longer system prompt gives more control but costs tokens on every call; prompt caching (a later lesson) removes much of that cost.

## Mistakes
- Treating the system prompt as a secret or a security boundary.
- Piling on contradictory rules.
- Never testing prompt changes.

## Self-check
Q: What belongs in a system prompt?
A: Stable instructions: role, tone, output format and rules. The changing question goes in the user message.
