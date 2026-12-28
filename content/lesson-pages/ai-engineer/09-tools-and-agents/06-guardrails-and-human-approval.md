---
id: ai-engineer-guardrails-and-human-approval
topic: ai-engineer
part: tools-and-agents
title: "Guardrails and human approval"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-agent-memory]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Guardrails are checks around the model: validate inputs, restrict tools, filter outputs, and ask a person before risky actions.

**Example:** the agent drafts a refund, but a human clicks approve before money moves.

## Key idea
Let the model propose and your code decide. Anything irreversible or costly needs a limit or an approval.

## Worked example
| Risk | Guardrail |
|---|---|
| Wrong tool arguments | validate with a schema before running |
| Dangerous action | human approval step |
| Data leak in the answer | output filter for secrets and personal data |
| Runaway loop | step and cost limits |

## Code
```python
RISKY = {"send_email", "issue_refund", "delete_record"}

def run_tool(name, args):
    if name in RISKY and not approved_by_human(name, args):   # pause for approval
        return "Not approved. Do not retry."
    return TOOLS[name](**args)
```

## Trade-offs
Approvals make agents safer but slower; apply them only to actions that are costly or hard to undo.

## Mistakes
- Relying on the prompt alone to prevent bad actions.
- Approving in bulk without showing the details.
- No audit log of tool calls.

## Self-check
Q: Which actions should need human approval?
A: Irreversible or costly ones such as sending messages, moving money or deleting data.
