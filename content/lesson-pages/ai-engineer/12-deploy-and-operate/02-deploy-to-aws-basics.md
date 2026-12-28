---
id: ai-engineer-deploy-to-aws-basics
topic: ai-engineer
part: deploy-and-operate
title: "Deploying to AWS: the simple picture"
level: intermediate
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-dockerize-your-api]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
A common path: push your image to a registry (ECR), run it as a service (ECS on Fargate, so no servers to manage), put a load balancer in front, and load secrets from a secrets manager.

**Example:** two copies of your API behind one web address.

## Key idea
Image in a registry, service runs it, load balancer shares traffic, secrets come from a manager, logs go to CloudWatch.

## Diagram
```text
user -> load balancer -> API containers (2+) -> LLM provider
                              |-> database / vector store
                              |-> secrets manager, logs
```

## Worked example
| Piece | AWS service |
|---|---|
| Image registry | ECR |
| Run containers without servers | ECS on Fargate |
| Share traffic and health checks | Application Load Balancer |
| Secrets | Secrets Manager |
| Logs and alarms | CloudWatch |

## Code
```text
Release steps
1. docker build -t my-api .   and push to ECR (tag with the commit id)
2. Update the service to the new image tag
3. Load balancer health check passes -> traffic shifts
4. Watch errors, latency and token cost; roll back if they jump
```

## Trade-offs
Managed services remove server work but cost more than a bare server; start small, and add scaling when real traffic needs it.

## Mistakes
- Using the `latest` tag so you cannot roll back.
- Storing secrets in plain environment values in the code repo.
- No health check or alarms.

## Self-check
Q: Where should deployed secrets come from?
A: From a secrets manager injected at run time, never from the code repo or the image.
