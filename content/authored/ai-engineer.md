---
cards: all
---

# Start here

## How this topic is organised

This is a beginner-friendly path to becoming an AI engineer, in small lessons you can finish in 5 to 12 minutes each. It was written in December 2026 and the API parts were checked against the official Claude documentation (platform.claude.com/docs). Model names, settings and prices change often, so always confirm them on the current models page before you ship.

You only need basic Python (functions, lists, dictionaries) and a rough idea of what an API is. Every lesson has the same blocks: Plain English, Key idea, an optional diagram, a worked example, short code, trade-offs, common mistakes and a self-check question.

| If you have | Start with |
|---|---|
| One evening before an interview | Part 9, then the self-check question at the end of each lesson |
| A few days | Parts 1 to 6 in order, then Part 8 |
| Time to build | All parts, then build the support bot from Part 9 |

| What changed recently | Where it is taught |
|---|---|
| The newest Claude models reject `temperature`, `top_p` and `top_k` | Part 1 (Randomness) |
| Thinking depth is set with `effort` instead of a thinking budget | Part 3 (Reasoning) |
| JSON that follows your schema can be enforced with structured outputs | Part 3 (Structured output) |
| Tools can run on your side (your code) or the provider's side (server tools) | Part 6 |

# How LLMs work

What an LLM is, tokens, the context window, randomness and why models make things up.

# Calling an LLM API

Your first call, messages and roles, system prompts, streaming, errors, retries and cost.

# Prompting

Clear instructions, examples, structured output, reasoning and defending against prompt injection.

# Embeddings and search

Turn text into vectors, search by meaning, store vectors, and combine keyword and vector search.

# RAG step by step

Answer from your own documents: chunking, retrieval, prompts, citations, failures and keeping data fresh.

# Tools and agents

Tool calling, the agent loop, MCP, memory, guardrails and when to use more than one agent.

# Serving with Python

Put your AI feature behind a FastAPI endpoint with streaming, validation, login and limits.

# Evaluate and ship

Test sets, measuring RAG, cost and speed, safety and monitoring in production.

# Interview practice

How to explain RAG, design a support bot and practise common questions out loud.
