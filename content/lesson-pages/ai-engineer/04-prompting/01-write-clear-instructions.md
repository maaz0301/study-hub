---
id: ai-engineer-write-clear-instructions
topic: ai-engineer
part: prompting
title: "Write clear instructions"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A good prompt says what to do, for whom, in what format, and what to avoid. Think of briefing a smart new colleague who knows nothing about your project.

**Example:** "Summarise this email in 3 bullet points for a busy manager. Keep each under 15 words."

## Key idea
Vague in, vague out. State the task, the audience, the format and the limits.

## Worked example
| Weak prompt | Better prompt |
|---|---|
| Summarise this | Summarise this in 3 bullets for a manager, under 15 words each |
| Write code | Write a Python function that removes duplicates, keeping order, with a docstring |
| Is this good? | Rate this 1-5 for clarity and give one fix |

## Code
```python
prompt = """Task: summarise the email below.
Audience: a busy manager.
Format: exactly 3 bullet points, each under 15 words.
Do not add information that is not in the email.

Email:
{email}"""
```

## Trade-offs
More detail gives more control and consistent output, but long prompts cost tokens and can hide the main instruction, so keep them organised.

## Mistakes
- Assuming the model knows your context.
- Asking for several unrelated things in one prompt.
- Saying what to avoid but never what to do.

## Self-check
Q: List four things a good prompt states.
A: The task, the audience, the output format and the limits or things to avoid.
