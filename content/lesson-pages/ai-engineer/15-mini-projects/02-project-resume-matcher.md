---
id: ai-engineer-project-resume-matcher
topic: ai-engineer
part: mini-projects
title: "Project: resume matcher"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-project-chat-with-a-pdf]
estimatedMinutes: 15
updatedAt: 2026-12-24
---

## Plain English
Rank candidates against a job description: parse both into structured data, find matching skills, score, and explain each ranking in one sentence.

**Example:** the top candidate has 5 of 6 must-have skills.

## Key idea
Combine structured extraction (skills, years), embeddings (similarity) and a transparent score, and keep a human in the decision.

## Worked example
| Step | Tool |
|---|---|
| Parse resume and job into fields | structured output (Pydantic schema) |
| Normalise skills | a small synonym list |
| Similarity | embeddings of experience sections |
| Score | weighted formula you can explain |
| Explain | one evidence-based sentence per candidate |

## Code
```python
score = (0.5 * must_have_coverage      # fraction of required skills found
       + 0.3 * semantic_similarity    # embedding match to the job text
       + 0.2 * experience_fit)        # years vs requirement

# never score on name, gender, age or photo; a person makes the final decision
```

## Trade-offs
A simple, explainable score is easier to defend than a black box. Ranking people is sensitive: audit for bias and keep privacy rules.

## Mistakes
- Using personal attributes in the score.
- Trusting extraction without spot checks.
- No human review of the final shortlist.

## Self-check
Q: Why keep a human in a resume-ranking system?
A: Hiring decisions are high-stakes and models can be biased or wrong, so the system should help a person decide, not decide alone.
