---
id: ai-engineer-fine-tuning-basics
topic: ai-engineer
part: beyond-text
title: "Fine-tuning basics"
level: intermediate
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-choosing-a-model]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
**Fine-tuning** continues training a ready-made model on your own examples, so it learns your style, format or narrow task.

**Example:** train a small model on 2,000 labelled support tickets so it classifies them in your exact categories.

## Key idea
Fine-tune for behaviour (format, tone, a narrow skill), not for facts that change. Try prompting and RAG first. Methods such as **LoRA** train only a small add-on, which is cheaper than changing every weight.

## Worked example
| Question | If yes |
|---|---|
| Can better instructions and examples fix it? | prompt first |
| Does it need current or private facts? | RAG, not fine-tuning |
| Need a fixed style or format at high volume? | consider fine-tuning |
| Have hundreds to thousands of clean examples? | fine-tuning is possible |

## Code
```text
Fine-tuning data (one example per line)
{"input": "Charged twice this month", "output": "billing"}
{"input": "App crashes on login", "output": "bug"}
{"input": "Please add dark mode", "output": "feature"}
```

## Trade-offs
Fine-tuning can cut prompt length and make output consistent, but needs good data, costs time and money, and must be redone when you change models. Check what your provider supports.

## Mistakes
- Fine-tuning before trying a better prompt.
- Using it to teach facts that will change.
- Training on messy or inconsistent examples.

## Self-check
Q: When is fine-tuning a good choice?
A: When you need a consistent style, format or narrow skill at scale, you have clean examples, and prompting alone is not enough.
