---
id: ai-engineer-few-shot-examples
topic: ai-engineer
part: prompting
title: "Show examples (few-shot prompting)"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-write-clear-instructions]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Instead of only describing what you want, show two or three input and output examples. The model copies the pattern.

**Example:** show how you label support tickets, then give a new ticket.

## Key idea
Examples teach format and judgement faster than long descriptions. Use varied, correct examples that cover edge cases.

## Worked example
| Input | Label |
|---|---|
| "App crashes on login" | bug |
| "Please add dark mode" | feature |
| "Charged twice this month" | billing |

## Code
```python
prompt = """Label the ticket as bug, feature or billing.

Ticket: App crashes on login
Label: bug

Ticket: Please add dark mode
Label: feature

Ticket: Charged twice this month
Label: billing

Ticket: {ticket}
Label:"""
```

## Trade-offs
Examples add tokens and can bias the model toward them; choose a small, varied set and test with and without.

## Mistakes
- Examples that all look the same.
- A wrong label in one example.
- Putting test data in the examples (it leaks the answer).

## Self-check
Q: Why do examples help?
A: They show the exact format and judgement you want, so the model follows the pattern instead of guessing.
