---
title: 'api-client-typescript v0.22.1'
categories: ['API Clients']
---

Api-client-typescript v0.22.1 includes 3 breaking removals, 14 additions, 68 changes.

{/* truncate */}

## Action Required

- Update callers of `client.agents.create()` to stop using `response.workflow.webhookUrl`.
- Update callers of `client.agents.import()` to stop using `response.workflowResult.workflow.webhookUrl`.
- Update callers of `client.search.retrievefeed()` to stop using `response.results[].primaryEntry.workflow.workflow.webhookUrl`.

## Changes

- Added `request.text` to `chat.create()`.
- Added `response.output[].content[].structuredOutput` to `chat.create()`.
- Added `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structuredOutput` to `chat.resume()`.
- Added `request.text` to `chat.createstream()`.
- Added `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structuredOutput` to `chat.createstream()`.
- Added `response.results[].endpoints.chat.structuredOutput` to `models.list()`.
- Added `error.status[404]` to `client.chat.retrieveapplication()`.
- Added `error.status[401]` to `client.agents.list()`.
- Added `error.status[401]` to `client.agents.run()`.
- Added `error.status[404]` to `client.documents.retrievepermissions()`.
- Added `error.status[404]` to `client.documents.summarize()`.
- Added `error.status[403]` to `client.pins.update()`.
- Added `error.status[403]` to `client.shortcuts.delete()`.
- Added `error.status[403]` to `client.shortcuts.update()`.
- Changed `error` on `client.agents.retrieve()`.
- Changed `error` on `client.agents.retrieveschemas()`.
- Changed `error` on `client.agents.runstream()`.
- Changed `error.code` on `skills.sync()`.
- Changed `response.[].union(ERROR).data.error.code` on `skills.previewsourcestream()`.
- Changed `error.code` on `skills.previewsourcestream()`.
- Changed `error.code` on `agents.search()`.
- Changed `error.code` on `agents.get()`.
- Changed `error.code` on `agents.update()`.
- Changed `error.code` on `agents.delete()`.
- Changed `error.code` on `agents.getschemas()`.
- Changed `error.code` on `agents.listruns()`.
- Changed `error.code` on `agents.createrun()`.
- Changed `error.code` on `search.query()`.
- Changed `error.code` on `agents.cancelrun()`.
- Changed `error.code` on `agents.respondtorun()`.
- Changed `error.code` on `agents.listversions()`.
- Changed `error.code` on `agents.createversion()`.
- Changed `error.code` on `agents.getversion()`.
- Changed `error.code` on `agents.deleteversion()`.
- Changed `response.[].union(run.failed).data.error.code` on `agents.createrunstream()`.
- Changed `error.code` on `agents.createrunstream()`.
- Changed `error.code` on `chat.create()`.
- Changed `error.code` on `chat.update()`.
- Changed `error.code` on `chat.resume()`.
- Changed `error.code` on `chat.cancel()`.
- Changed `error.code` on `chat.createstream()`.
- Changed `error.code` on `models.list()`.
- Changed `error.code` on `skills.create()`.
- Changed `error.code` on `skills.list()`.
- Changed `error.code` on `skills.import()`.
- Changed `error.code` on `skills.validate()`.
- Changed `error.code` on `skills.previewsource()`.
- Changed `error.code` on `skills.update()`.
- Changed `error.code` on `skills.delete()`.
- Changed `error.code` on `skills.retrieve()`.
- Changed `error.code` on `skills.retrievecontent()`.
- Changed `error.code` on `skills.createversion()`.
- Changed `error.code` on `skills.listversions()`.
- Changed `error.code` on `skills.retrieveversion()`.
- Changed `error.code` on `agents.create()`.
- Changed `error.code` on `skills.retrieveversioncontent()`.
- Changed `error.code` on `agents.getrun()`.
- Changed `error.code` on `search.listfilters()`.
- Changed `error.code` on `admin.oauth.clients.list()`.
- Changed `error.code` on `admin.oauth.clients.get()`.
- Changed `error.code` on `admin.idpgroups.list()`.
- Changed `error.code` on `admin.idpgroups.get()`.
- Changed `error.code` on `admin.agents.list()`.
- Changed `error.code` on `departments.list()`.
- Changed `error.code` on `departments.get()`.
- Changed `error.code` on `anonymousauthtokens.create()`.
- Changed `error.code` on `users.list()`.
- Changed `error.code` on `users.get()`.
- Changed `error.code` on `documents.getbyurl()`.
- Changed `error.code` on `documents.getbyid()`.
- Changed `error.code` on `documents.batch()`.
- Changed `error.code` on `triggers.create()`.
- Changed `error.code` on `triggers.list()`.
- Changed `error.code` on `triggers.get()`.
- Changed `error.code` on `triggers.update()`.
- Changed `error.code` on `triggers.delete()`.
- Changed `error.code` on `triggers.searchevents()`.
- Changed `error.code` on `triggers.listpresets()`.
- Changed `error.code` on `triggers.getpreset()`.
- Changed `error.code` on `triggers.listpresetinputvalues()`.
- Changed `error.code` on `triggers.searchpresetevents()`.
- Changed `error` on `client.pins.retrieve()`.

## Breaking Changes

- Removed `response.workflow.webhookUrl` from `client.agents.create()`.
- Removed `response.workflowResult.workflow.webhookUrl` from `client.agents.import()`.
- Removed `response.results[].primaryEntry.workflow.workflow.webhookUrl` from `client.search.retrievefeed()`.

## Source

- [Release notes](https://github.com/gleanwork/api-client-typescript/releases/tag/v0.22.1)
