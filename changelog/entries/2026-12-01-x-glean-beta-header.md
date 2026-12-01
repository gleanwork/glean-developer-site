---
title: 'Opt in to beta APIs with the X-Glean-Beta header'
categories: ['API', 'Feature']
---

Send `X-Glean-Beta: true` to opt in to beta API features. It replaces `X-Glean-Include-Experimental` as the documented opt-in header. The old header is still accepted and means the same thing, so existing integrations keep working.

{/* truncate */}

## What changed

- `X-Glean-Beta: true` enables beta endpoints, fields, and parameters. `X-Glean-Include-Experimental: true` still does too.
- The API clients have an `includeBeta` option (`include_beta` in Python, `WithIncludeBeta` in Go) and an `X_GLEAN_INCLUDE_BETA` environment variable, starting in TypeScript SDK 0.21.0 and Python, Go, and Java SDK 0.18.0. `includeExperimental` and `X_GLEAN_INCLUDE_EXPERIMENTAL` keep working. The clients still send `X-Glean-Include-Experimental: true`, which every Glean instance accepts.
- Every endpoint, field, and parameter is at one of four release stages: `unreleased`, `beta`, `ga`, or `deprecated`. Unreleased features aren't published. Beta features need the opt-in header and may change without notice. GA features are covered by the deprecation policy. Deprecated features still work until their removal date.

## What to do

Nothing is required. To use the new name, send `X-Glean-Beta: true` instead of `X-Glean-Include-Experimental: true`, or set `includeBeta` in the API clients. If beta endpoints stay hidden with `X-Glean-Beta`, or a browser request fails its CORS preflight, your Glean instance doesn't accept the new header yet. Keep sending `X-Glean-Include-Experimental: true`.

## Documentation

- [Beta APIs](/beta/overview)
- [Deprecations](/deprecations/overview)
