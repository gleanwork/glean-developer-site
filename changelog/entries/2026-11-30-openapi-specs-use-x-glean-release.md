---
title: 'Published OpenAPI specs mark lifecycle stages with x-glean-release'
categories: ['API', 'Breaking']
---

The published OpenAPI specs now mark each operation's lifecycle stage with the `x-glean-release` extension. The `x-glean-experimental` and `x-glean-deprecated` extensions are gone. This only affects tools that parse the specs. API requests, responses, and the API clients do not change.

{/* truncate */}

## What changed

- Operations, parameters, and properties carry `x-glean-release` with a `stage` of `beta`, `ga`, or `deprecated`. It replaces `x-glean-experimental`, which marked beta operations, and `x-glean-deprecated`, which marked deprecations.
- A beta operation can also give an `introduced` date and a `docs` link. Calls to it still need the `X-Glean-Include-Experimental: true` header.
- A deprecated node gives its details under `deprecation`, with `message`, `introduced`, and `removal`. The standard `deprecated: true` flag is still set on deprecated nodes.

```yaml
x-glean-release:
  stage: deprecated
  deprecation:
    message: Use POST /api/v2/new instead
    introduced: '2026-02-03'
    removal: '2027-01-15'
```

## What to do

If a script or tool reads `x-glean-experimental` or `x-glean-deprecated` from the specs, read `x-glean-release` instead. Treat an operation as beta when `stage` is `beta`, and as deprecated when `stage` is `deprecated`.

## Documentation

- [Beta APIs](/beta/overview)
- [Deprecations](/deprecations/overview)
