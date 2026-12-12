---
title: 'api-client-python v0.19.0'
categories: ['API Clients']
---

Api-client-python v0.19.0 includes 9 additions, 62 changes.

{/* truncate */}

## Changes

- Added `request.categories[].enum(lookback)` to `client.search.retrieve_feed()`.
- Added `request.draft` to `agents.create()`.
- Added `response.agent.is_draft` to `agents.create()`.
- Added `request.state` to `agents.get()`.
- Added `response.agent.is_draft` to `agents.get()`.
- Added `response.results[].is_draft` to `admin.agents.list()`.
- Added `response.run.status.enum(requires_input)` to `agents.create_run()`.
- Added `request.draft` to `agents.update()`.
- Added `response.agent.is_draft` to `agents.update()`.
- Changed `request.source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.search.query_as_admin()`.
- Changed `response.results[].structured_results[].team.emails[]` on `client.search.query_as_admin()`.
- Changed `response.results[]` on `client.search.retrieve_feed()`.
- Changed `request.teams[].emails[]` on `indexing.people.bulk_index_teams()`.
- Changed `request.team.emails[]` on `indexing.people.index_team()`.
- Changed `response.metadata.last_verifier.related_documents[].results[].structured_results[].team.emails[]` on `client.verification.verify()`.
- Changed `response.documents[].metadata.last_verifier.related_documents[].results[].structured_results[].team.emails[]` on `client.verification.list()`.
- Changed `response.metadata.last_verifier.related_documents[].results[].structured_results[].team.emails[]` on `client.verification.add_reminder()`.
- Changed `request.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.update()`.
- Changed `response.shortcut.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.update()`.
- Changed `response.shortcuts[].added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.list()`.
- Changed `response.shortcut.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.retrieve()`.
- Changed `request.data.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.create()`.
- Changed `response.shortcut.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.shortcuts.create()`.
- Changed `response.results[].related_documents[].results[].structured_results[].team.emails[]` on `client.entities.read_people()`.
- Changed `response.results[].related_documents[].results[].structured_results[].team.emails[]` on `client.entities.list()`.
- Changed `request.source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.search.query()`.
- Changed `response.results[].structured_results[].team.emails[]` on `client.search.query()`.
- Changed `request.source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.search.recommendations()`.
- Changed `response.results[].structured_results[].team.emails[]` on `client.search.recommendations()`.
- Changed `response.collection.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.add_items()`.
- Changed `response.results[].document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.search.autocomplete()`.
- Changed `response.attribution.related_documents[].results[].structured_results[].team.emails[]` on `client.pins.create()`.
- Changed `request.body.structured_list[].document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.announcements.create()`.
- Changed `response.body.structured_list[].document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.announcements.create()`.
- Changed `request.body.structured_list[].document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.announcements.update()`.
- Changed `response.body.structured_list[].document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.announcements.update()`.
- Changed `request.data.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.create()`.
- Changed `response.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.create()`.
- Changed `request.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.update()`.
- Changed `response.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.update()`.
- Changed `response.answer_result.answer.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.retrieve()`.
- Changed `response.answer_results[].answer.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.answers.list()`.
- Changed `request.messages[].citations[].source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.chat.create()`.
- Changed `response.messages[].citations[].source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.chat.create()`.
- Changed `request` on `client.chat.retrieve()`.
- Changed `response` on `client.chat.retrieve()`.
- Changed `error.created_by.related_documents[].results[].structured_results[].team.emails[]` on `client.chat.retrieve()`.
- Changed `response.chat_results[].chat.created_by.related_documents[].results[].structured_results[].team.emails[]` on `client.chat.list()`.
- Changed `request.messages[].citations[].source_document.metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.chat.create_stream()`.
- Changed `response.workflow.author.related_documents[].results[].structured_results[].team.emails[]` on `client.agents.create()`.
- Changed `response.collection.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.delete_item()`.
- Changed `response.pins[].attribution.related_documents[].results[].structured_results[].team.emails[]` on `client.pins.list()`.
- Changed `response.collection.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.retrieve()`.
- Changed `response.workflow_result.workflow.author.related_documents[].results[].structured_results[].team.emails[]` on `client.agents.import()`.
- Changed `request.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.update()`.
- Changed `response.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.update()`.
- Changed `response.collection.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.update_item()`.
- Changed `request.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.create()`.
- Changed `response.union(class (0)).collection.added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.create()`.
- Changed `response.collections[].added_roles[].person.related_documents[].results[].structured_results[].team.emails[]` on `client.collections.list()`.
- Changed `response.documents.Map<DocumentOrError>.union(Document).metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.documents.retrieve()`.
- Changed `response.documents[].metadata.author.related_documents[].results[].structured_results[].team.emails[]` on `client.documents.retrieve_by_facets()`.
- Changed `response.glean_assist.activity_insights[].user.related_documents[].results[].structured_results[].team.emails[]` on `client.insights.retrieve()`.
- Changed `response.search_response.results[].structured_results[].team.emails[]` on `client.messages.retrieve()`.
- Changed `response.attribution.related_documents[].results[].structured_results[].team.emails[]` on `client.pins.update()`.
- Changed `response.pin.attribution.related_documents[].results[].structured_results[].team.emails[]` on `client.pins.retrieve()`.
- Changed `request` on `agents.search()`.
- Changed `response` on `agents.search()`.
- Changed `response.results[].reason` on `triggers.search_preset_events()`.
- Changed `response.results[].reason` on `triggers.search_events()`.
- Changed `request.feedback1` on `client.activity.feedback()`.

## Source

- [Release notes](https://github.com/gleanwork/api-client-python/releases/tag/v0.19.0)
