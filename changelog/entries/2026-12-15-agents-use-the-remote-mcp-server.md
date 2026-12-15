---
title: 'Existing agents use the Remote MCP server'
categories: ['Documentation', 'MCP']
---

The Search API pages and Choose a retrieval interface now say that an existing agent, such as Claude Code, Cursor, or ChatGPT, pulls Glean content in through the Remote MCP server rather than the REST APIs. The REST APIs remain the path for building your own application or agent.

{/* truncate */}

## Changes

- Documentation: Rewrote [Choose a retrieval interface](/api-info/client/getting-started/choosing-a-retrieval-interface) around this split. To give an existing agent Glean content as context, connect it to the [Remote MCP server](https://developers.glean.com/guides/mcp). To build your own application or agent, use the REST APIs.
- Documentation: Added this guidance to the Platform and Client Search API overviews, the Platform and Client API search reference pages, and the Direct API, LangChain, Agent Toolkit, and LLM content guides.
- Documentation: Added guidance for coding agents that read the docs on the search, quickstart, authentication, and API client pages, and in the docs MCP server's research skill.
