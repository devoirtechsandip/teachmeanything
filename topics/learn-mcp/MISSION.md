# Mission: Model Context Protocol (MCP) in Modern Agentic Workflows

## Why
Build and connect reliable Python MCP servers from scratch so coding and workflow agents can access external tools, live data, and structured prompts without brittle custom glue code.

## Success looks like
- Explain why MCP turns the N×M integration problem into M+N and trace the Host, Client, and Server JSON-RPC 2.0 flow.
- Build and inspect a working Python `stdio` MCP server using `uv` and `mcp[cli]` (`MCPServer` + `mcp dev`) exposing Tools, Resources, and Prompts.
- Architect production agentic tool surfaces with disciplined context budgeting, remote Streamable HTTP transport, and explicit security/sandboxing boundaries.

## Constraints
- Starting from zero prior MCP design experience; follow a sequenced fundamentals-first path (mental models -> Python implementation -> agentic architecture).
- Hands-on coding uses **Python** (`mcp[cli]` / `uv`).
- Lessons use interactive HTML simulators and retrieval practice rather than passive text walls.

## Out of scope
- Training or fine-tuning base LLMs.
- Proprietary, non-MCP agent plugin formats.
- Cross-referencing or importing material from other topics in this repository.
