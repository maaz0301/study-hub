---
id: ai-engineer-project-support-agent
topic: ai-engineer
part: mini-projects
title: "Project: support agent with tools"
level: advanced
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-project-resume-matcher]
estimatedMinutes: 20
updatedAt: 2026-12-24
---

## Plain English
Build an agent that answers from your help articles (RAG) and can look up an order and open a ticket (tools), with approval for anything that changes data.

**Example:** "Where is my order 123?" calls `get_order`; "I want a refund" drafts a ticket for a person to approve.

## Key idea
Read-only tools run freely; write tools pause for approval. Log every tool call, and cap steps and cost.

## Worked example
| Tool | Type | Rule |
|---|---|---|
| search_articles | read | runs freely |
| get_order | read | runs freely, checks the user owns the order |
| create_ticket | write | needs approval |
| issue_refund | write | needs approval, amount limit |

## Code
```python
TOOLS = {"search_articles": search_articles, "get_order": get_order,
         "create_ticket": create_ticket, "issue_refund": issue_refund}
NEEDS_APPROVAL = {"create_ticket", "issue_refund"}

def run_tool(name, args, user):
    if name == "get_order" and not owns(user, args["order_id"]):
        return "Not allowed."
    if name in NEEDS_APPROVAL and not approved(name, args):
        return "Waiting for approval."
    return TOOLS[name](**args)
```

## Trade-offs
More tools mean more capability and more risk; add them one at a time, each with tests and limits.

## Mistakes
- Letting the agent act on any user's order.
- No step or cost limit.
- No audit log of tool calls.

## Self-check
Q: How do you make a support agent safe?
A: Give it least-privilege tools, check ownership on every call, require approval for write actions, cap steps and cost, and log every call.
