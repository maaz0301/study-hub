---
id: ai-engineer-secrets-auth-and-rate-limits
topic: ai-engineer
part: serving-with-python
title: "Secrets, login and rate limits"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-validate-input-and-output]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
An AI endpoint costs money per call, so protect it: keep keys in a secrets manager, require login, check what each user may see, and limit how often they can call.

**Example:** 20 requests per minute per user, with a daily token cap.

## Key idea
Authentication says who you are; authorisation says what you may do; rate limits cap damage. Retrieval must also respect each user's permissions.

## Worked example
| Risk | Protection |
|---|---|
| Leaked key | secrets manager, rotation, per-service keys with spending caps |
| Anyone can call | login with short-lived tokens |
| One user sees another's documents | filter retrieval by tenant or permission |
| Cost abuse | rate limits and token caps |

## Code
```python
from fastapi import Depends

async def current_user(token: str = Depends(oauth2_scheme)):
    return verify_token(token)                       # who is calling?

@app.post("/chat")
async def chat(req: ChatRequest, user=Depends(current_user)):
    check_rate_limit(user.id)                        # how often?
    docs = search(req.question, filter={"tenant": user.tenant})   # what may they see?
    return await answer(req.question, docs)
```

## Trade-offs
Strong limits protect cost and data but can frustrate heavy users; make the limits visible and sensible.

## Mistakes
- Filtering documents after the model has already seen them.
- One shared key for every service.
- Logging prompts that contain personal data or secrets.

## Self-check
Q: How do you stop one user from seeing another's documents in a RAG app?
A: Store a tenant or permission field with each chunk and filter by it in the search itself, before anything reaches the model.
