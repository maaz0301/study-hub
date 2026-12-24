---
id: ai-engineer-tokens-and-context-window
topic: ai-engineer
part: how-llms-work
title: "Tokens and the context window"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-is-an-llm]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
Models read **tokens**, which are pieces of words (often 3 to 4 characters in English). The **context window** is the most tokens the model can handle at once, counting your input and its output together.

**Example:** "unbelievable" may become 3 tokens: "un", "believ", "able".

## Key idea
You pay by tokens and the context window is a hard limit, so shorter, focused prompts are cheaper, faster and often better.

## Worked example
| Text | Rough tokens |
|---|---|
| One short sentence | 10 to 20 |
| One page of text | about 600 |
| A 50-page document | about 30,000 |

## Code
```python
# a rough rule: 1 token is about 4 characters of English
def rough_tokens(text: str) -> int:
    return len(text) // 4

print(rough_tokens("Hello, how are you today?"))  # about 6
```

## Trade-offs
Bigger context windows let you include more material, but cost and delay grow with size, and models can miss details buried in the middle of very long input.

## Mistakes
- Counting words instead of tokens when estimating cost.
- Stuffing in every document "just in case".
- Forgetting that the reply also uses the window.

## Self-check
Q: What counts toward the context window?
A: Everything in the request (system prompt, history, documents, tools) plus the tokens of the model's reply.
