---
id: ai-engineer-chunking-documents
topic: ai-engineer
part: rag-step-by-step
title: "Chunking: splitting documents"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-what-is-rag]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
You cannot embed a whole book as one vector. You split documents into **chunks** (a few hundred tokens), usually with a small overlap, and embed each chunk.

**Example:** split a manual by headings so each chunk is one complete topic.

## Key idea
Good chunks are self-contained: one idea, with its heading. Cut by structure (headings, paragraphs) before cutting by size.

## Worked example
| Chunking style | Result |
|---|---|
| Fixed 500 tokens | fast, but can cut sentences and tables |
| By paragraph or heading | keeps ideas whole |
| With 10 to 15% overlap | keeps context across borders |
| Tables kept whole | numbers stay with their headers |

## Code
```python
def chunk(text, size=800, overlap=100):
    chunks, start = [], 0
    while start < len(text):
        chunks.append(text[start:start + size])   # characters here for simplicity
        start += size - overlap                   # step back so chunks overlap
    return chunks
```

## Trade-offs
Small chunks are precise but lose context; large chunks keep context but dilute the match and use more tokens. Test sizes on your own questions.

## Mistakes
- Splitting in the middle of a table or code block.
- No heading or source stored with the chunk.
- Choosing a size once and never testing it.

## Self-check
Q: Why use overlap between chunks?
A: So a sentence or idea that sits on a border still appears whole in at least one chunk.
