---
id: ai-engineer-design-a-support-bot
topic: ai-engineer
part: interview-practice
title: "System design: a customer-support bot"
level: intermediate
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-explain-rag-in-an-interview]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
A common design question: build a support bot that answers from the company's help articles and can create tickets. Walk through requirements, data, retrieval, the model step, safety and operations.

**Example:** answer "How do I reset my password?" with a source, and open a ticket if it cannot help.

## Key idea
Clarify requirements, then walk the system end to end, naming one risk and one metric per part.

## Worked example
| Part | Design choice |
|---|---|
| Data | ingest help articles, clean, chunk by heading, store with metadata |
| Retrieval | hybrid search with a reranker, filtered by product and language |
| Answer | prompt with numbered sources, "not found" path |
| Actions | tool to create a ticket, with approval for refunds |
| Safety | prompt-injection defences, personal data filter |
| Ops | eval set, logging, cost caps, feedback button |

## Code
```text
user -> API (auth, rate limit) -> retrieve (hybrid + rerank) -> LLM (sources, rules) -> answer
                                          |-> tool: create_ticket (approval) -> helpdesk
logging + eval set + cost caps around everything
```

## Trade-offs
Explain the trade-off you made (for example a reranker adds delay but improves accuracy) so the interviewer sees your reasoning.

## Mistakes
- Skipping requirements questions (scale, languages, accuracy bar).
- No handling for "I do not know".
- Ignoring permissions and cost.

## Self-check
Q: Name one metric for each part of a support bot.
A: Retrieval: recall@k. Answers: faithfulness. Actions: approval rate and errors. Product: resolution rate and thumbs-down rate. Ops: cost per conversation.
