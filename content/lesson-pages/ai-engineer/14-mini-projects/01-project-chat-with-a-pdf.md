---
id: ai-engineer-project-chat-with-a-pdf
topic: ai-engineer
part: mini-projects
title: "Project: chat with a PDF"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: []
estimatedMinutes: 15
updatedAt: 2026-12-24
---

## Plain English
Build a small app that answers questions about one PDF, with page numbers as sources. It uses everything from the RAG part.

**Example:** upload a company handbook and ask "How many vacation days do I get?".

## Key idea
Build in small steps and test each: extract text, chunk, embed and store, retrieve, answer with citations.

## Worked example
| Step | You build | Test |
|---|---|---|
| 1 | extract text per page | page count matches |
| 2 | chunk (keep page number) | no chunk cut mid-table |
| 3 | embed and store | a search returns the right page |
| 4 | answer with sources | says "not found" for unrelated questions |
| 5 | FastAPI endpoint | upload and ask works end to end |

## Code
```python
# outline
pages = extract_pages("handbook.pdf")                 # [(page_no, text), ...]
chunks = [c for p, t in pages for c in chunk(t, page=p)]
store.add(chunks, embed([c["text"] for c in chunks]))

def ask(question):
    hits = store.search(embed([question])[0], k=4)
    prompt = build_prompt(question, hits)               # numbered sources with page numbers
    return ask_model(prompt)
```

## Trade-offs
Start with text-only PDFs. Scanned pages and tables need OCR or a layout-aware parser, which you can add once the basics work.

## Mistakes
- Losing the page number when chunking.
- Skipping the "not found" test.
- Testing with only one easy question.

## Self-check
Q: What must each chunk keep so you can cite sources?
A: Its source details, here the document name and page number.
