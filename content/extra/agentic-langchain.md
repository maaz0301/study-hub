# More interview questions

## What is the difference between ReAct prompting and native tool calling?

In classic **ReAct** the model writes text like `Thought: … Action: search[query]` and your code **parses** that text, which is fragile. With **native tool calling** the provider's API returns **structured tool calls** (name plus JSON arguments) that match a schema, so parsing is reliable and the model is trained for it. Modern agents (including `create_agent`) use native tool calling; ReAct is the idea (reason, act, observe), not the format.

## How do you run long-running agent tasks without blocking a request?

Move the agent to a **background worker**: the API starts a run, returns a **run id** immediately, and the client **polls** or receives a **webhook/stream**. Persist state with a **checkpointer** (Postgres) so the run survives restarts and can **resume** after a human interrupt. Use a queue (Celery, Arq, Temporal) for retries and concurrency limits, set a maximum duration and step count, and stream progress events to the UI.

## When should you use multi-agent instead of one agent with many tools?

Start with **one agent**. Split when: the prompt/tool list gets so long the model becomes unreliable; tasks need **different instructions, models or permissions** (a researcher with web access, a coder with a sandbox); work can run **in parallel**; or you want clear ownership and testing per role. Costs: more tokens, more latency, harder debugging. Prefer a **supervisor with a few specialists** over free-form agent chatter.

## What is semantic caching for LLM calls?

A **semantic cache** stores previous questions as embeddings along with their answers. For a new question, if the closest stored one is **similar enough** (above a threshold), return the saved answer instead of calling the model. It cuts cost and latency for repeated or paraphrased queries. Risks: wrong hits when similar-looking questions need different answers (so tune the threshold, scope per tenant/user, and add TTLs) and stale answers when data changes.

## What should you log and trace from an agent?

Every **step**: the input messages, model name and parameters, the **tool calls with arguments and results**, token counts, latency and cost per step, errors/retries, the final answer, and user feedback. Use **LangSmith**, OpenTelemetry or similar to view the trajectory as a tree. Redact secrets and PII, keep a sample of full traces, and build dashboards for success rate, tool-error rate, cost per task and p95 latency.

## How do you control the cost of an agent?

Use the **smallest model** that passes evals (route easy steps to small models), set **step, token and time budgets**, cache results (tool outputs and semantic cache), trim context (summaries, retrieval instead of full history), use **prompt caching** for long stable prompts, run independent tool calls in **parallel**, and stop early when the answer is good enough. Track cost per task and alert on outliers.

## How do you test an agent when the model is non-deterministic?

Layer your tests: **unit-test tools** normally; test the graph logic with a **fake/mocked model** that returns scripted tool calls; run **scenario evals** against the real model with a fixed dataset, checking outcome and trajectory (right tool, right arguments), using temperature 0 and several runs; add **LLM-as-judge** rubrics for quality; record and replay real traces for regression; and run them in CI before changing prompts or models.

## MCP: what are tools, resources and prompts?

An MCP server can expose three things: **tools** (functions the model may call, such as `create_issue`), **resources** (read-only data the app can load into context, such as files or database rows, identified by URIs), and **prompts** (reusable prompt templates the user can pick). The client (the AI app) discovers them over stdio or HTTP, and decides what to show the model. Tools **act**, resources **inform**, prompts **guide**.

## How do you write memory to an agent safely?

Decide **what** is worth remembering (stable preferences and facts, not every message), extract it with an LLM using **structured output**, attach **scope** (user id), timestamp and source, deduplicate and resolve conflicts (new overrides old), and let users **view, edit and delete** memories. Do not store secrets, and never let one user's memory leak into another's. Retrieve only relevant memories at the start of a run to keep prompts small.

## What is the difference between a retriever and a tool in LangChain?

A **retriever** takes a query and returns **documents** (usually from a vector store), and is usually part of a fixed RAG pipeline. A **tool** is a function the model **decides** to call, with a name, description and argument schema. You can wrap a retriever as a tool (`retriever.as_tool` / `create_retriever_tool`) so an agent chooses **when** to search, which is the basis of agentic RAG.

## How do you add guardrails and approval to an agent in LangGraph?

Put checks in the graph: a **validation node** before tool execution (allow-listed tools, schema and range checks), an **`interrupt()`** node for human approval of sensitive tools (it pauses and checkpoints the run), an **output check** node (groundedness, format, PII) before replying, and **budgets** (`recursion_limit`, token and cost limits). Keep approval requests specific ("Refund $79 to order 1234?") and record decisions for audit.

## LangChain vs LangGraph: when does LangGraph win?

**LangChain** gives you the building blocks: model wrappers, prompts, tools, retrievers and output parsers, plus a quick way to create an agent. **LangGraph** is the **runtime** for the control flow: you describe the app as a **graph** of nodes (steps) and edges (what runs next) over a shared, typed **state**.

LangGraph wins when you need:
- **Explicit control flow:** branches, loops, retries, a "critic then revise" cycle, or several agents handing work to each other, instead of whatever a single agent loop decides.
- **Durable state:** a **checkpointer** saves state after each step, so a run survives a crash, can be resumed or replayed, and keeps a conversation per `thread_id`.
- **Human in the loop:** `interrupt()` pauses before a risky step (send, pay, delete) and resumes later with approval or edits.
- **Streaming and observability** of each node, and **parallel** branches that merge their results.
- **Long-running, production workflows** where you must test and reason about every step.

Stay with plain LangChain (or no framework) for a **simple chain** or a single RAG call: fixed steps, no loops, no pause. A graph adds structure you do not need there. They also work together: LangGraph nodes can call LangChain models, tools and retrievers.

## How would you design an agentic AI application? LangGraph, CrewAI or something else, and why?

**Start from the problem, not the framework.** Use a plain workflow (a fixed chain of steps) when the path is known. Add an agent only where the model must **decide** the next step, and keep that part small.

**Design steps:**
1. **Define the job and the limits:** what the agent may do, what it must never do, and what "done" means.
2. **Tools:** a few well-described, typed tools with narrow permissions. Read tools run freely; **write tools need approval**.
3. **State and memory:** short-term state per run, long-term memory in a store, scoped per user.
4. **Control flow:** a router or planner, worker steps, a verifier or critic, and **hard limits** (max steps, max cost, timeouts).
5. **Reliability:** retries with backoff, idempotent tools, checkpoints, and a safe fallback.
6. **Safety:** treat retrieved text and tool results as untrusted (prompt injection), validate tool arguments, and add guardrails and human approval.
7. **Evaluate and observe:** traces for every step, a test set of tasks with expected outcomes, cost and latency tracking.

**Choosing a framework:**
- **LangGraph:** my default for **production** when I need explicit control, durable state, human approval and streaming.
- **CrewAI:** quick to set up **role-based** multi-agent crews ("researcher", "writer") for prototypes and content workflows, with less control of the exact flow.
- **Other options:** the OpenAI Agents SDK or the Claude Agent SDK for provider-native agents with built-in tool loops; AutoGen or Microsoft Agent Framework for conversational multi-agent setups; or **no framework** for a small single agent.

A strong answer ends with the trade-off: fewer agents and fewer steps are cheaper, faster and easier to debug, so add complexity only where the evaluation shows it helps.

## How do you stop an agent from telling the user "your order is placed" when the tool call actually failed?

This happens when the model writes the **confirmation from its own expectation** instead of from the tool's real result. The fix is to make the success message depend on **verified data**, not on the model's wording.

- **Return explicit results from tools:** `{"ok": false, "error": "timeout"}` or `{"ok": true, "order_id": "ORD-1001"}`. With the Claude API, send failures back as a `tool_result` with `is_error: true`, so the model sees that it failed.
- **Build critical confirmations in code:** only say "placed" when a real `order_id` exists, and fill the message from that id. Let the model write the friendly wording around verified facts, not the facts themselves.
- **Timeouts mean "unknown", not "failed" or "success":** check the order status before retrying, and send an **idempotency key** with every write so a retry cannot create a second order.
- **Retry sensibly** (limited tries, backoff) and **fail honestly** after that: tell the user what happened, offer a retry, or hand off to support.
- **Add a read-back or verifier step** for high-stakes actions: after `create_order`, call `get_order` and confirm the state before reporting success.
- **Test it:** add fault-injection cases to your evals (tools that time out, return errors or return empty data) and assert that the final answer never claims success.

```python
def place_order(api, cart_id):
    try:
        res = api.create({}, idempotency_key=cart_id)       # safe to retry: same key, same order
    except Exception as e:
        return {"ok": False, "error": str(e)}
    return {"ok": True, "order_id": res["id"]}

def reply(result):
    if result["ok"]:
        return f"Your order {result['order_id']} is placed."          # built from verified data
    return "I could not place your order. Retry or contact support?"  # no claim about charges unless verified
```
