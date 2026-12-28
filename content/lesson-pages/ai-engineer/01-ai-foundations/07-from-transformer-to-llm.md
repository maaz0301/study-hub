---
id: ai-engineer-from-transformer-to-llm
topic: ai-engineer
part: ai-foundations
title: "From transformer to LLM: how a chatbot is trained"
level: intermediate
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-transformers-and-attention]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
An LLM is a very large transformer trained in stages: first on huge amounts of text to predict the next token (**pre-training**), then on examples of good instructions and answers (**instruction tuning**), then adjusted with human or AI feedback so it is helpful and safe (**alignment**).

**Example:** the pre-trained model completes text; the tuned model answers questions politely.

## Key idea
Pre-training gives knowledge and language skill; later stages teach it to follow instructions and behave. You usually use the finished model through an API.

## Worked example
| Stage | Data | Result |
|---|---|---|
| Pre-training | huge amounts of text | predicts the next token well |
| Instruction tuning | instructions and good answers | follows requests |
| Alignment (feedback) | preferences, safety examples | helpful, safer behaviour |
| Your prompt and tools | your task | the answer you need |

## Code
```text
raw text  ->  pre-training      ->  base model (completes text)
Q&A pairs ->  instruction tuning ->  assistant model
feedback  ->  alignment          ->  the model you call by API
```

## Trade-offs
Training costs a fortune, so almost everyone builds on existing models; your leverage is data, prompts, tools and evaluation.

## Mistakes
- Believing the model was trained on your private data.
- Thinking the model learns from your chats live (it does not, unless a provider says it does).
- Confusing the base model with the tuned assistant.

## Self-check
Q: What are the main stages of building a chat LLM?
A: Pre-training on lots of text, instruction tuning on example conversations, and alignment with feedback.
