---
title: 'api-client-python v0.19.2'
categories: ['API Clients']
---

Api-client-python v0.19.2 includes 3 changes.

{/* truncate */}

## Changes

- Changed `response.output[].content[].structured_output` on `chat.create()`.
- Changed `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structured_output` on `chat.resume()`.
- Changed `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structured_output` on `chat.create_stream()`.

## Source

- [Release notes](https://github.com/gleanwork/api-client-python/releases/tag/v0.19.2)
