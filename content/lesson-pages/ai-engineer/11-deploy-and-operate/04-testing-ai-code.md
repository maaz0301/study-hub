---
id: ai-engineer-testing-ai-code
topic: ai-engineer
part: deploy-and-operate
title: "Testing code that calls an LLM"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-background-jobs-and-queues]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Normal unit tests need steady results, but model output varies. Test your own code with a **fake model**, and test quality separately with an eval set.

**Example:** check that your code handles a reply with bad JSON.

## Key idea
Two layers: fast deterministic tests with a stubbed model, and slower evals against the real model.

## Worked example
| Layer | What it checks | Model |
|---|---|---|
| Unit tests | parsing, retries, prompts built correctly | fake |
| Integration tests | API routes, database, auth | fake or sandbox |
| Evals | answer quality on real examples | real |

## Code
```python
class FakeModel:
    def ask(self, prompt):
        return '{"category": "billing", "urgent": true}'   # always the same

def test_ticket_parser():
    result = classify_ticket("Charged twice", model=FakeModel())
    assert result.category == "billing" and result.urgent is True
```

## Trade-offs
Fake models make tests fast and free but cannot catch quality problems, which is why you still need evals.

## Mistakes
- Calling the real API in every unit test (slow, costly, flaky).
- Testing exact wording of model answers.
- Having evals but never running them in CI.

## Self-check
Q: Why use a fake model in unit tests?
A: It makes tests fast, free and repeatable, so they check your code and not the model's variable output.
