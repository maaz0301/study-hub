---
id: ai-engineer-how-to-present-your-project
topic: ai-engineer
part: mini-projects
title: "How to present a project in an interview"
level: beginner
tags: [ai-engineer]
languages: [text]
prerequisites: [ai-engineer-project-support-agent]
estimatedMinutes: 6
updatedAt: 2026-12-24
---

## Plain English
Interviewers remember a clear story more than a long feature list. Describe the problem, your design, one hard problem you solved, how you measured it and what you would improve.

**Example:** "Answers were wrong on tables, so I changed ingestion and raised accuracy on my test set."

## Key idea
Use five beats: problem, design, a hard bug, results with numbers, next steps.

## Worked example
| Beat | Example sentence |
|---|---|
| Problem | Support staff spent hours finding policy answers. |
| Design | RAG over help articles, with sources and a not-found path. |
| Hard problem | Tables were split; I kept them whole and cut wrong numbers. |
| Result | Recall@5 went from 62% to 81% on 50 test questions. |
| Next | Add reranking and a feedback button. |

## Code
```text
Template (60 to 90 seconds)
Problem  -> Design -> One hard problem -> Result with a number -> What I would do next
```

## Trade-offs
Honest numbers from a small test set beat vague claims; say how you measured and what you do not know yet.

## Mistakes
- Listing technologies with no story.
- Claiming results with no measurement.
- Not knowing the weak points of your own project.

## Self-check
Q: What five beats make a good project story?
A: The problem, the design, one hard problem you solved, the result with a number, and what you would improve next.
