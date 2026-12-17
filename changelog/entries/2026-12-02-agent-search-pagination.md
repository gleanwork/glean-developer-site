---
title: 'Search agents returns results in pages of up to 100'
categories: ['API', 'Breaking']
---

`POST /api/agents/search` now returns at most 100 agents per response. Integrations that make a single call and can see more than 100 matching agents get only the first page and must follow `next_cursor` to get the rest.

{/* truncate */}

## What changed

- The request accepts `page_size` (1 to 100, default 100) and `cursor`. A request that sends neither gets the first 100 matching agents.
- The response adds `has_more`, which is `true` when more matching agents follow this page, and `next_cursor`, which is `null` or absent when `has_more` is `false`. The results stay in the `agents` array.
- A cursor works only with the `name` filter of the request that returned it. A malformed or expired cursor, or one sent with a different `name`, returns `400`.

## What to do

If your integration searches agents without a `name` filter, or with one that can match more than 100 agents, page through the results. While `has_more` is `true`, send the same request again with `cursor` set to `next_cursor` and the same `name`. If you get a `400` for the cursor, start the search again without one.

## Documentation

- [Agents API overview](/api/platform-api/agents-overview)
- [Search agents](/api/platform-api/platform-agents-search)
