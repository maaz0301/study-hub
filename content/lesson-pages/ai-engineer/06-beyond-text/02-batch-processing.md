---
id: ai-engineer-batch-processing
topic: ai-engineer
part: beyond-text
title: "Batch processing for big jobs"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-images-and-documents]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
When you have thousands of items and no one is waiting (labelling reviews, summarising documents, running evals), send them as a **batch**. They run in the background at about half the price.

**Example:** classify 50,000 support tickets overnight.

## Key idea
Batch = cheaper and slower. Match each result to its request with `custom_id`, because the order is not guaranteed.

## Worked example
| Need | Use |
|---|---|
| User is waiting for the answer | normal call |
| Thousands of items, results later | batch (about 50% cheaper) |
| Nightly evals | batch |

## Code
```python
batch = client.messages.batches.create(requests=[
    {"custom_id": f"ticket-{i}",
     "params": {"model": "claude-sonnet-5-6", "max_tokens": 100,
                "messages": [{"role": "user", "content": f"Label this ticket: {t}"}]}}
    for i, t in enumerate(tickets)
])
# later: poll until batch.processing_status == "ended", then read the results by custom_id
```

## Trade-offs
Most batches finish within an hour, but can take up to 24 hours, and results are kept for a limited time, so download them promptly.

## Mistakes
- Using a batch for something a user is waiting on.
- Assuming results come back in order.
- Not handling the requests that errored or expired.

## Self-check
Q: Why use `custom_id` in a batch?
A: Results can come back in any order, so `custom_id` is how you match each result to its request.
