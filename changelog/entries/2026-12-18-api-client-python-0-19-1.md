---
title: 'api-client-python v0.19.1'
categories: ['API Clients']
---

Api-client-python v0.19.1 includes 3 breaking removals, 14 additions, 68 changes.

{/* truncate */}

## Action Required

- Update callers of `client.agents.create()` to stop using `response.workflow.webhook_url`.
- Update callers of `client.agents.import()` to stop using `response.workflow_result.workflow.webhook_url`.
- Update callers of `client.search.retrieve_feed()` to stop using `response.results[].primary_entry.workflow.workflow.webhook_url`.

## Changes

- Added `request.text` to `chat.create()`.
- Added `response.output[].content[].structured_output` to `chat.create()`.
- Added `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structured_output` to `chat.resume()`.
- Added `request.text` to `chat.create_stream()`.
- Added `response.[].union(RESPONSE_COMPLETED).data.response.output[].content[].structured_output` to `chat.create_stream()`.
- Added `response.results[].endpoints.chat.structured_output` to `models.list()`.
- Added `error.status[404]` to `client.chat.retrieve_application()`.
- Added `error.status[401]` to `client.agents.list()`.
- Added `error.status[401]` to `client.agents.run()`.
- Added `error.status[404]` to `client.documents.retrieve_permissions()`.
- Added `error.status[404]` to `client.documents.summarize()`.
- Added `error.status[403]` to `client.pins.update()`.
- Added `error.status[403]` to `client.shortcuts.delete()`.
- Added `error.status[403]` to `client.shortcuts.update()`.
- Changed `error` on `client.agents.retrieve()`.
- Changed `error` on `client.agents.retrieve_schemas()`.
- Changed `error` on `client.agents.run_stream()`.
- Changed `error.code` on `skills.sync()`.
- Changed `response.[].union(ERROR).data.error.code` on `skills.preview_source_stream()`.
- Changed `error.code` on `skills.preview_source_stream()`.
- Changed `error.code` on `agents.search()`.
- Changed `error.code` on `agents.get()`.
- Changed `error.code` on `agents.update()`.
- Changed `error.code` on `agents.delete()`.
- Changed `error.code` on `agents.get_schemas()`.
- Changed `error.code` on `agents.list_runs()`.
- Changed `error.code` on `agents.create_run()`.
- Changed `error.code` on `search.query()`.
- Changed `error.code` on `agents.cancel_run()`.
- Changed `error.code` on `agents.respond_to_run()`.
- Changed `error.code` on `agents.list_versions()`.
- Changed `error.code` on `agents.create_version()`.
- Changed `error.code` on `agents.get_version()`.
- Changed `error.code` on `agents.delete_version()`.
- Changed `response.[].union(run.failed).data.error.code` on `agents.create_run_stream()`.
- Changed `error.code` on `agents.create_run_stream()`.
- Changed `error.code` on `chat.create()`.
- Changed `error.code` on `chat.update()`.
- Changed `error.code` on `chat.resume()`.
- Changed `error.code` on `chat.cancel()`.
- Changed `error.code` on `chat.create_stream()`.
- Changed `error.code` on `models.list()`.
- Changed `error.code` on `skills.create()`.
- Changed `error.code` on `skills.list()`.
- Changed `error.code` on `skills.import()`.
- Changed `error.code` on `skills.validate()`.
- Changed `error.code` on `skills.preview_source()`.
- Changed `error.code` on `skills.update()`.
- Changed `error.code` on `skills.delete()`.
- Changed `error.code` on `skills.retrieve()`.
- Changed `error.code` on `skills.retrieve_content()`.
- Changed `error.code` on `skills.create_version()`.
- Changed `error.code` on `skills.list_versions()`.
- Changed `error.code` on `skills.retrieve_version()`.
- Changed `error.code` on `agents.create()`.
- Changed `error.code` on `skills.retrieve_version_content()`.
- Changed `error.code` on `agents.get_run()`.
- Changed `error.code` on `search.list_filters()`.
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
- Changed `error.code` on `documents.get_by_url()`.
- Changed `error.code` on `documents.get_by_id()`.
- Changed `error.code` on `documents.batch()`.
- Changed `error.code` on `triggers.create()`.
- Changed `error.code` on `triggers.list()`.
- Changed `error.code` on `triggers.get()`.
- Changed `error.code` on `triggers.update()`.
- Changed `error.code` on `triggers.delete()`.
- Changed `error.code` on `triggers.search_events()`.
- Changed `error.code` on `triggers.list_presets()`.
- Changed `error.code` on `triggers.get_preset()`.
- Changed `error.code` on `triggers.list_preset_input_values()`.
- Changed `error.code` on `triggers.search_preset_events()`.
- Changed `error` on `client.pins.retrieve()`.

## Breaking Changes

- Removed `response.workflow.webhook_url` from `client.agents.create()`.
- Removed `response.workflow_result.workflow.webhook_url` from `client.agents.import()`.
- Removed `response.results[].primary_entry.workflow.workflow.webhook_url` from `client.search.retrieve_feed()`.

## Source

- [Release notes](https://github.com/gleanwork/api-client-python/releases/tag/v0.19.1)
