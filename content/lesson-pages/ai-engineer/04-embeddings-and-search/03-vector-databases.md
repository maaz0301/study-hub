---
id: ai-engineer-vector-databases
topic: ai-engineer
part: embeddings-and-search
title: "Vector databases"
level: beginner
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-similarity-search]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
A vector database stores vectors with their text and details (metadata) and finds the nearest ones quickly. Examples include pgvector (inside PostgreSQL), Qdrant, Pinecone and Chroma.

**Example:** store each help-article chunk with its vector, source URL and product.

## Key idea
Store vector plus text plus metadata, so you can filter (by user, product, date) while you search.

## Worked example
| Stored item | Contents |
|---|---|
| id | chunk-42 |
| vector | [0.12, -0.80, ...] |
| text | To reset your password, open Settings... |
| metadata | source=help/password, product=web, tenant=acme |

## Code
```python
# the idea (the exact API depends on the database you choose)
db.upsert(id="chunk-42", vector=vec, text=chunk, metadata={"source": "help/password", "tenant": "acme"})

hits = db.search(vector=query_vec, top_k=5, filter={"tenant": "acme"})   # filter while searching
```

## Trade-offs
A dedicated vector database scales well; pgvector keeps everything in one database you already run. Start simple, move when you need scale.

## Mistakes
- Skipping metadata, then being unable to filter by user.
- Filtering after retrieval instead of during it.
- Never deleting vectors for removed documents.

## Self-check
Q: Why store metadata next to each vector?
A: So you can filter during search (by user, product, date, permission) and show the source.
