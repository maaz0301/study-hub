---
id: ai-engineer-background-jobs-and-queues
topic: ai-engineer
part: deploy-and-operate
title: "Background jobs and queues"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-deploy-to-aws-basics]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Some AI tasks take minutes (summarise 500 documents). A web request should not wait that long. Instead, put a job on a **queue**, return a job id at once, and let a worker do it and save the result.

**Example:** the user uploads a PDF and gets "processing, check back soon".

## Key idea
Request returns fast with a job id; a worker does the slow part; the client polls (or gets a message) for the result.

## Worked example
| Step | Who |
|---|---|
| 1. Upload and enqueue | API returns job id (202 Accepted) |
| 2. Process | worker takes the job, calls the model |
| 3. Save result | database or object storage |
| 4. Read status | client calls GET /jobs/{id} |

## Code
```python
@app.post("/summaries", status_code=202)
async def create(req: SummaryRequest):
    job_id = queue.enqueue(summarise_document, req.document_id)   # slow work happens elsewhere
    return {"job_id": job_id, "status": "queued"}

@app.get("/summaries/{job_id}")
async def status(job_id: str):
    return queue.get_status(job_id)   # queued | running | done | failed
```

## Trade-offs
Queues add moving parts but protect your API from slow work, allow retries and let you scale workers separately.

## Mistakes
- Making users wait on a long request until it times out.
- No retries or dead-letter handling for failed jobs.
- Running the same job twice with no idempotency.

## Self-check
Q: Why not run a 5-minute AI task inside a normal web request?
A: The request would time out and tie up a server. Queue the job, return a job id, and let a worker finish it.
