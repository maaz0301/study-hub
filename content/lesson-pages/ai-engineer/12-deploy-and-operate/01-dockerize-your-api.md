---
id: ai-engineer-dockerize-your-api
topic: ai-engineer
part: deploy-and-operate
title: "Put your API in a Docker container"
level: beginner
tags: [ai-engineer]
languages: [dockerfile]
prerequisites: []
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A container packs your app and everything it needs, so it runs the same on your laptop and on a server. You describe it in a `Dockerfile`.

**Example:** your FastAPI chat service as one image.

## Key idea
Install dependencies first (cached), copy code last, run as a normal user, and pass secrets at run time, never inside the image.

## Worked example
| Dockerfile line | Why |
|---|---|
| FROM python:3.12-slim | small base image |
| COPY requirements.txt + pip install | dependencies cached until they change |
| COPY . . | your code (changes often) |
| CMD uvicorn ... | how the app starts |

## Code
```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd -m app && chown -R app /app
USER app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Trade-offs
Containers give repeatable deploys but add a build step; keep images small and scan them for known vulnerabilities.

## Mistakes
- Putting `ANTHROPIC_API_KEY` inside the image.
- Copying everything before installing dependencies (slow builds).
- Running as root.

## Self-check
Q: Why copy `requirements.txt` and install before copying the rest of the code?
A: So Docker can reuse the cached dependency layer until the requirements change, which makes builds much faster.
