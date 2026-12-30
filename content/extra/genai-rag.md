# More interview questions

## How would you answer a question whose answer is spread across several documents?

This is **multi-hop retrieval**. Options, from simple to advanced: (1) retrieve more chunks (k = 20–30) and **re-rank** to keep the best 5–8; (2) **query decomposition**: have the LLM split the question into sub-questions, retrieve for each, then combine; (3) **agentic RAG**: an agent searches, reads, and searches again until it has enough evidence; (4) **GraphRAG**: build a knowledge graph of entities and relations so related facts are linked. Always cite sources and say "I don't know" if the evidence is incomplete.

## What is GraphRAG and when is it worth the extra work?

GraphRAG extracts **entities and relationships** from documents into a graph (and often community summaries), then retrieves by following links instead of only by vector similarity. It helps with questions about **connections** ("how is supplier A linked to incident B?") and **global questions** ("what are the main themes?"). It costs more (extraction with an LLM, graph storage, updates), so use it when plain vector + keyword search misses relationship-heavy questions.

## How do you handle tables, charts and scanned PDFs in RAG?

Use a **layout-aware parser** (Docling, Unstructured, cloud document AI) that keeps tables as structured rows/markdown, extracts text with OCR for scans, and keeps headings and page numbers as **metadata**. For charts or diagrams, caption them with a **vision model** and embed the caption (or use multimodal embeddings). Chunk tables **as whole units** with their header, and test retrieval on real table questions.

## How do you decide chunk size and overlap empirically?

Build a **golden set** of 50–100 real questions with the correct source passages. Try several settings (for example 200, 400, 800 tokens; overlap 0, 10%, 20%) and measure **recall@k** and **answer faithfulness** for each. Pick the smallest setting that keeps recall high. Different document types (policies, code, tables) may need different strategies, such as splitting by headings, sentences or functions.

## What happens when you switch to a new embedding model?

Vectors from different models are **not comparable**, so you must **re-embed the whole corpus** into a new index. Plan it as a migration: build the new index in parallel, compare quality on the golden set, switch traffic (alias swap), keep the old index for rollback, then delete it. Store the model name and version in the metadata so you always know which model made which vector.

## How do you prevent leaking personal or confidential data through RAG?

Apply **access control at retrieval time** (filter by the user's permissions in the vector query, never only in the prompt), **redact or tokenize PII** during ingestion, keep per-tenant namespaces, and filter outputs with a PII detector. Log what was retrieved for audit, avoid sending sensitive data to third-party models without a data-processing agreement, and test with "cross-tenant" probing questions.

## What is prompt caching and when does it help?

Providers can **cache the processed prefix of a prompt** (system instructions, long documents, tool definitions) so repeated requests that start with the same text are cheaper and faster. It helps when you send the same large context many times (a long policy document, few-shot examples, a codebase). Put **stable content first** and changing content (the user question) last, because only an identical prefix is reused.

## How do you version prompts and catch regressions?

Store prompts in **version control** (not scattered in code), give them versions, and run an **evaluation suite** on every change: a fixed set of inputs with expected properties (format valid, facts cited, refusal when needed), scored by code checks and an **LLM-as-judge** rubric. Compare to the previous version and block deploys that score worse. Also pin the model version, because a model update can change behaviour.

## What are guardrails and how do you implement them?

Guardrails are checks **around** the model: **input** checks (prompt-injection detection, topic filters, PII), **output** checks (JSON schema validation, toxicity, groundedness against retrieved sources, banned content), and **action** checks (allow-lists, approval for risky tools). Implement with validators in code (Pydantic, regex), classifier models, or libraries (Guardrails AI, NeMo Guardrails, provider safety APIs). Fail safe: retry once, then return a refusal or escalate to a human.

## How do you choose between long context, RAG and fine-tuning?

- **Long context**: simplest when the whole document fits and queries are rare; cost and latency grow with every token, and accuracy can drop in the middle.
- **RAG**: best for large, changing or permissioned knowledge and for citations.
- **Fine-tuning**: best for consistent style, format or a specialised skill, not for adding facts.
Often you combine them: RAG for knowledge, a good prompt for behaviour, and a small fine-tune only if prompting is not enough.

## How would you summarise a document that is longer than the context window?

Use **map-reduce**: split into sections, summarise each (map), then summarise the summaries (reduce); or **refine**: summarise the first part, then update the summary with each next part. Map-reduce is parallel and faster; refine keeps better flow but is sequential. For quality, keep headings, ask for key facts and numbers, and verify important claims against the source.

## Why do LLMs struggle with spelling, counting letters and arithmetic?

They read **tokens** (word pieces), not letters, so "strawberry" may be 2–3 chunks and the model never sees individual characters. They also predict likely text rather than execute an algorithm, so exact maths can fail. The fix is to give them **tools**: a code interpreter or calculator for arithmetic and a string function for letter counts.

## How do you evaluate a RAG system end to end?

Measure the **retriever** (recall@k, MRR, nDCG: is the right passage in the top results?) and the **generator** (faithfulness: is every claim supported by the context; answer relevance; completeness) separately, so you know which part to fix. Use a golden dataset, automated metrics (RAGAS-style) plus an LLM judge calibrated against human labels, and online signals (thumbs, escalations). Run it in CI for every change to chunking, embeddings, prompts or models.

## A document changes after it is in the vector DB: how do you update its embeddings and remove stale chunks?

The danger is **leaving old chunks behind**: the retriever then returns text that no longer exists, and the model answers from it. Treat each document as a set of chunks that you **replace as a unit**.

1. **Give every chunk metadata:** `doc_id`, `doc_version` (or a content hash), `chunk_index` and `source`. Make chunk ids deterministic, for example `hash(doc_id + chunk_text)`.
2. **Detect the change.** Keep a record of each document's content hash and `updated_at` in a normal database. On a webhook, a change feed or a nightly sync, compare hashes and skip documents that did not change.
3. **Re-chunk and re-embed** the new version. For efficiency, only embed chunks whose hash is new and reuse unchanged ones.
4. **Replace safely.** Write the new chunks first, then delete the old ones, so users never see a gap:

```python
new_version = doc.version + 1
vector_db.upsert(chunks_with(doc_id=doc.id, version=new_version))
vector_db.delete(filter={"doc_id": doc.id, "version": {"$lt": new_version}})
```

5. **Handle deletes.** When a document is removed or access is revoked, delete every chunk with that `doc_id` (**tombstone** first if your store is eventually consistent), and purge any caches that held answers from it.
6. **Check it worked.** Count chunks per document, run a periodic job that finds `doc_id`s no longer in the source of truth, and add a test that edits a fact and checks that the old answer disappears.

If you switch the **embedding model**, vectors from different models cannot be mixed. Re-embed into a new index and swap over (blue/green).

## Describe the full RAG pipeline, from ingestion to answer, and how you evaluate it

**Ingestion (offline):** load sources, **parse** and clean (tables, headers, OCR), **chunk** (by structure, with some overlap), attach **metadata** (source, version, permissions), **embed**, and store in a **vector DB** (plus a keyword index for hybrid search).

**Query (online):**
1. **Understand the query:** rewrite it using the chat history, or expand it into sub-questions.
2. **Retrieve:** vector search plus BM25, with **metadata and permission filters**.
3. **Re-rank:** a cross-encoder keeps the best 5 to 10 passages.
4. **Build the prompt:** instructions, the retrieved passages with ids, and the question. Tell the model to answer only from the context and to say when it does not know.
5. **Generate** (stream the tokens) and attach **citations** to the passages used.
6. **Guard and log:** check the output (grounding, safety, personal data) and trace every step.

**Evaluate each part separately:**
- **Retrieval:** recall@k, MRR and nDCG on a golden set of questions with known source passages.
- **Generation:** **faithfulness** (is every claim supported by the context?), answer relevance, completeness, and correct "I don't know" answers.
- **End to end:** an LLM judge calibrated against human labels, plus online signals (thumbs, escalations, follow-up rate), latency and cost per answer.

Run the evaluation in CI for every change to chunking, embeddings, prompts or models, so a regression shows up before release.

## Your RAG pipeline splits PDFs into 500-token chunks, and questions about tables return wrong numbers. Why, and how do you redesign ingestion?

**Why it fails.** A fixed-size splitter counts tokens and ignores layout. It cuts a table **in the middle of a row**, and it separates the **header** ("Region", "Q3 revenue") from the numbers. A chunk that holds only `4.2M | 3.8M | 5.1M` has no meaning, so retrieval finds the wrong chunk and the model fills the gap with a guess. Flattened PDF text also mixes up the order of cells and columns.

**How to redesign it:**
1. **Parse with the layout in mind.** Use a layout-aware parser (Docling, Unstructured, or a cloud document-AI service) that detects tables, headings and figures, and gives you tables as structured rows (Markdown, HTML or JSON), not a stream of text.
2. **Keep each table whole.** Make one chunk per table, with its **title, caption, page number and column headers**. If it is too big, split by **row groups** and **repeat the header and title** in every piece.
3. **Index two forms.** Embed a short **natural-language summary** of the table ("Quarterly revenue by region, FY2025") for retrieval, and store the **exact table** to put in the prompt for generation. Summaries match questions well, and the exact table avoids copying errors.
4. **For heavily numeric data, use SQL.** Load the table into a database (or DataFrame) and let the model write a **text-to-SQL** query that runs against it. Databases are exact for sums, filters and comparisons, and a language model is not. Run it with a **read-only** account, check the query, and show the numbers it returned.
5. **Check the numbers.** Add a **grounding check**: every number in the answer must appear in the retrieved table (or the query result), and if not, retry or say "I can't find that".
6. **Measure it.** Build a **table-specific question set** (lookups, comparisons, totals, "which region had the highest...") with known answers and track **exact-match accuracy** and retrieval recall for it, separate from your general RAG score. Run it in CI whenever the parser, chunking or prompt changes.

The same idea applies to charts and forms: parse by structure, keep the context with the data, and verify the output.

## How would you handle LLM uncertainty when your app serves millions of users?

At that scale a 1% wrong-answer rate means **thousands of wrong answers a day**, so you cannot rely on the model being right. You design the system to **limit, detect and contain** uncertainty:

1. **Shrink what the model can get wrong.** Ground answers in retrieved documents and require citations. Use **structured outputs** and schema validation so a reply is either valid or rejected. Use plain code (not the model) for anything that must be exact: prices, dates, totals, permissions.
2. **Let it say "I don't know".** Give it an explicit abstain path ("not found in the sources"), and test that it uses it.
3. **Measure confidence.** Useful signals: whether the retrieved sources actually support the answer (a groundedness check), agreement between several sampled answers (self-consistency), a verifier or LLM-as-judge on risky answers, and token probabilities where your provider exposes them. No single signal is perfect, so combine them.
4. **Route by risk.** High confidence goes straight out. Low confidence triggers a retry with more context, a stronger model, a safe fallback message, or a **human handoff**. Actions that change money or data need approval.
5. **Measure all the time.** Keep a fixed eval set that you run before every change, then sample real traffic for review, log every prompt, source and tool call, and alert on shifts in refusal rate, thumbs-down rate and cost.
6. **Release carefully.** Canary or A/B new prompts and models on a small share of users, with an easy rollback.

The interview answer in one line: *reduce it with grounding and code, detect it with checks and evals, contain it with fallbacks and humans, and never let a low-confidence answer trigger an irreversible action.*
