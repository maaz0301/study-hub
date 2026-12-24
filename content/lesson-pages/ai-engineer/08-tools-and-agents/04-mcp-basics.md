---
id: ai-engineer-mcp-basics
topic: ai-engineer
part: tools-and-agents
title: "MCP: a standard way to connect tools"
level: intermediate
tags: [ai-engineer]
languages: [python]
prerequisites: [ai-engineer-the-agent-loop]
estimatedMinutes: 8
updatedAt: 2026-12-24
---

## Plain English
The Model Context Protocol (MCP) is a standard for connecting AI apps to tools and data. An MCP server offers tools (and data and prompts); any MCP-aware app can use them without custom code per app.

**Example:** one "calendar" MCP server works in several assistants.

## Key idea
MCP is like a USB port for tools: build the server once, and many AI apps can plug into it.

## Worked example
| MCP part | Meaning |
|---|---|
| Server | offers tools, resources and prompts |
| Client | the AI app that connects to the server |
| Tools | actions the model can call |
| Resources | data the app can read |

## Code
```python
# the idea: your app connects to a server and lists its tools
tools = mcp_client.list_tools()          # e.g. search_docs, create_ticket
result = mcp_client.call_tool("search_docs", {"query": "refund policy"})
```

## Trade-offs
MCP saves integration work and makes tools reusable, but you must trust each server: it can read data and perform actions.

## Mistakes
- Connecting servers you do not trust.
- Exposing write tools with no approval.
- Assuming MCP makes a tool safe by itself.

## Self-check
Q: What problem does MCP solve?
A: It gives AI apps one standard way to connect to tools and data, so each tool does not need custom code for every app.
