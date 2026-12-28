---
id: ai-engineer-env-vars-and-secrets
topic: ai-engineer
part: python-for-ai
title: "Environment variables and secrets"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 6
updatedAt: 2026-12-24
---

## Plain English
API keys must never sit in your code. You keep them in **environment variables** (values set outside the program) and read them when the app starts. For local work, a `.env` file holds them and stays out of git.

**Example:** the Anthropic SDK reads `ANTHROPIC_API_KEY` for you.

## Key idea
Code goes in git; secrets do not. Read secrets from the environment, and in production load them from a secrets manager.

## Worked example
| Where | What goes there |
|---|---|
| Source code | no keys, ever |
| `.env` file (local only) | keys for development, listed in `.gitignore` |
| Environment variables | what your program reads |
| Secrets manager (production) | real keys, rotated and access-controlled |

## Code
```python
import os

api_key = os.environ["ANTHROPIC_API_KEY"]   # raises an error if missing (good: fail early)
model = os.environ.get("MODEL_NAME", "claude-sonnet-5-6")   # optional, with a default

# .gitignore must contain:  .env
```

## Trade-offs
Failing fast when a key is missing is annoying at first, but it beats a confusing error halfway through a request.

## Mistakes
- Committing a `.env` file or a key in a notebook.
- Printing keys in logs.
- Using one shared key for every project.

## Self-check
Q: Where should an API key live in development and in production?
A: In development, in an environment variable (often loaded from an ignored `.env` file). In production, in a secrets manager.
