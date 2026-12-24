---
id: ai-engineer-what-is-an-llm
topic: ai-engineer
part: how-llms-work
title: "What is a large language model?"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-is-an-ai-engineer]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
An LLM is a program trained on huge amounts of text to predict the next piece of text. By predicting one piece after another it can answer questions, write code and summarise.

**Example:** given "The capital of France is", it predicts " Paris" because that is very likely.

## Key idea
An LLM generates likely text. It does not look facts up, so it can sound sure and still be wrong.

## Diagram
```text
prompt: "The sky is"  ->  model picks a likely next token  ->  " blue"  ->  repeat
```

## Worked example
| Step | Text so far | Next piece |
|---|---|---|
| 1 | The sky is |  blue |
| 2 | The sky is blue |  because |
| 3 | The sky is blue because |  light |

## Code
```python
# the model repeats this loop until it decides to stop
text = "The sky is"
while not finished:
    token = predict_next(text)   # the model's job
    text += token
```

## Trade-offs
Next-piece prediction makes models flexible (one model, many tasks) but also makes exact facts, maths and counting unreliable without tools.

## Mistakes
- Believing it "knows" things the way a database does.
- Assuming a confident tone means a correct answer.
- Forgetting it has a training cut-off date.

## Self-check
Q: In one sentence, what does an LLM do?
A: It predicts the next piece of text, over and over, which produces answers, code and summaries.
