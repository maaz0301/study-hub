---
id: ai-engineer-temperature-and-sampling
topic: ai-engineer
part: how-llms-work
title: "Temperature: controlling randomness"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-tokens-and-context-window]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
When the model picks the next token it has a list of options with probabilities. **Temperature** controls how adventurous the choice is: low is predictable, high is varied.

**Example:** for extracting an invoice number you want low; for brainstorming names you may want higher.

## Key idea
Low randomness suits facts and structured output; high randomness suits creative work. The newest Claude models (such as Sonnet 5.6) return an error if you send `temperature`, `top_p` or `top_k`, so you steer them with the prompt instead. Other providers and older models still accept it.

## Worked example
| Task | Randomness |
|---|---|
| Extract data, classify | low |
| Answer from documents | low |
| Brainstorm, write stories | medium to high |

## Code
```python
# Models that accept the setting (older Claude models, most other providers):
response = client.messages.create(
    model="claude-haiku-4-5-20251001",
    max_tokens=300,
    temperature=0.2,   # low = steady answers
    messages=[{"role": "user", "content": "Classify this review: positive or negative?"}],
)

# Newest Claude models: omit temperature/top_p/top_k (they give a 400 error)
# and ask in the prompt: "Answer with one word: positive or negative."
```

## Trade-offs
Low randomness gives repeatable results that are easy to test; high randomness gives variety but makes bugs harder to reproduce. Always read the current model page, because supported settings change between models.

## Mistakes
- Expecting identical output every time even at low randomness.
- Raising randomness to "fix" a wrong answer.
- Copying a `temperature` setting into code for a newer model that rejects it.

## Self-check
Q: Which task wants a lower temperature: brainstorming or data extraction?
A: Data extraction, because you want steady, predictable output.
