---
cards: all
---

# Start here

## How this topic is organised

This is a beginner-friendly path to becoming an AI engineer, in small lessons you can finish in 5 to 12 minutes each. It was written in December 2026 and the API parts were checked against the official Claude documentation (platform.claude.com/docs). Model names, settings and prices change often, so always confirm them on the current models page before you ship.

You only need basic Python (functions, lists, dictionaries) and a rough idea of what an API is. Every lesson has the same blocks: Plain English, Key idea, an optional diagram, a worked example, short code, trade-offs, common mistakes and a self-check question.

| If you have | Start with |
|---|---|
| One evening before an interview | Interview practice and Mini projects, then the self-check question at the end of each lesson |
| A few days | AI foundations through Tools and agents in order, then Serving with Python |
| Time to build | All parts, then build the three Mini projects |

| What changed recently | Where it is taught |
|---|---|
| The newest Claude models reject `temperature`, `top_p` and `top_k` | How LLMs work (Temperature) |
| Thinking depth is set with `effort` instead of a thinking budget | Prompting (Reasoning) |
| JSON that follows your schema can be enforced with structured outputs | Prompting (Structured output) |
| Tools can run on your side (your code) or the provider's side (server tools) | Tools and agents |

# AI foundations

A learning roadmap, machine learning basics, neural networks, how they learn, and transformers.

# How LLMs work

What an LLM is, tokens, the context window, randomness and why models make things up.

# Python for AI

The small Python skills AI apps need: secrets, JSON and async code.

# Calling an LLM API

Your first call, messages and roles, system prompts, streaming, errors, retries and cost.

# Prompting

Clear instructions, examples, structured output, reasoning and defending against prompt injection.

# Beyond text

Images and PDFs, batch jobs, choosing a model, and RAG vs fine-tuning.

# Embeddings and search

Turn text into vectors, search by meaning, store vectors, and combine keyword and vector search.

# RAG step by step

Answer from your own documents: chunking, retrieval, prompts, citations, failures and keeping data fresh.

# Tools and agents

Tool calling, the agent loop, MCP, memory, guardrails and when to use more than one agent.

# Frameworks and databases

LangChain and LangGraph basics, and vector search inside PostgreSQL.

# Serving with Python

Put your AI feature behind a FastAPI endpoint with streaming, validation, login and limits.

# Deploy and operate

Containers, cloud deployment, background jobs and testing AI code.

# Evaluate and ship

Test sets, measuring RAG, cost and speed, safety and monitoring in production.

# Interview practice

How to explain RAG, design a support bot and practise common questions out loud.

# Mini projects

Three small projects that prove the skills: a PDF chatbot, a resume matcher and a support agent.
