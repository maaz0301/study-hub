---
id: ai-engineer-update-documents-in-the-index
topic: ai-engineer
part: rag-step-by-step
title: "Keeping the index up to date"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-rag-failure-modes]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
Documents change. If you only add new chunks, the old, wrong chunks stay and the bot may quote them. You must replace or delete the old chunks for a changed document.

**Example:** a refund policy changes from 14 to 30 days.

## Key idea
Give every chunk a `doc_id` and a version. When a document changes, write the new chunks, then delete the old ones for that `doc_id`.

## Worked example
| Event | Action |
|---|---|
| Document edited | re-chunk, embed, replace the old chunks |
| Document deleted | delete all chunks with that doc_id |
| Access removed | delete or hide its chunks |
| Embedding model changed | re-embed everything into a new index |

## Code
```python
def reindex(doc):
    new_version = doc.version + 1
    db.upsert(chunks_of(doc, version=new_version))                         # write the new first
    db.delete(filter={"doc_id": doc.id, "version": {"$lt": new_version}})  # then remove the old
```

## Trade-offs
Writing new before deleting old avoids a gap where users get no answer, at the cost of briefly storing both.

## Mistakes
- Only appending, never deleting.
- Forgetting to purge caches that held old answers.
- Mixing embedding models in one index.

## Self-check
Q: A document was edited. How do you avoid stale answers?
A: Re-chunk and re-embed it, then delete the old chunks for that document id (write new first, then delete old).
