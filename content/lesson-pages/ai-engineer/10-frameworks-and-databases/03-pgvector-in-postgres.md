---
id: ai-engineer-pgvector-in-postgres
topic: ai-engineer
part: frameworks-and-databases
title: "Vector search inside PostgreSQL (pgvector)"
level: intermediate
tags: [ai-engineer]
languages: [sql]
prerequisites: [ai-engineer-a-first-langgraph]
estimatedMinutes: 10
updatedAt: 2026-12-24
---

## Plain English
If you already use PostgreSQL, the `pgvector` extension lets you store vectors in a column and search them with SQL, so you need no separate vector database.

**Example:** a `chunks` table with text, metadata and an embedding column.

## Key idea
Use `<=>` for cosine distance (smaller is closer), `ORDER BY` it, and add an index for speed. Filters are normal SQL `WHERE` clauses.

## Worked example
| Operator | Meaning |
|---|---|
| <=> | cosine distance |
| <-> | straight-line (L2) distance |
| <#> | negative inner product |

## Code
```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
  id        bigserial PRIMARY KEY,
  tenant    text NOT NULL,
  body      text NOT NULL,
  embedding vector(1024)          -- size must match your embedding model
);

CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);   -- fast approximate search

-- 5 closest chunks for one tenant ($1 is the query embedding)
SELECT id, body, 1 - (embedding <=> $1) AS similarity
FROM chunks
WHERE tenant = 'acme'
ORDER BY embedding <=> $1
LIMIT 5;
```

## Trade-offs
pgvector keeps data, filters and vectors in one place and is simple to run, but very large collections may need tuning or a dedicated vector database.

## Mistakes
- A vector size that does not match the embedding model.
- Searching without an index on a big table.
- Mixing embeddings from different models in one column.

## Self-check
Q: What does `ORDER BY embedding <=> $1` do?
A: It sorts rows by cosine distance to the query vector, so the closest (most similar) rows come first.
