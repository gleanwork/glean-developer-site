---
title: 'api-client-typescript v0.22.0'
categories: ['API Clients']
---

Api-client-typescript v0.22.0 includes 9 additions, 62 changes.

{/* truncate */}

## Changes

- Added `request.feedRequest.categories[].enum(lookback)` to `client.search.retrievefeed()`.
- Added `request.draft` to `agents.create()`.
- Added `response.agent.isDraft` to `agents.create()`.
- Added `request.state` to `agents.get()`.
- Added `response.agent.isDraft` to `agents.get()`.
- Added `response.results[].isDraft` to `admin.agents.list()`.
- Added `response.run.status.enum(requiresInput)` to `agents.createrun()`.
- Added `request.platformAgentUpdateRequest.draft` to `agents.update()`.
- Added `response.agent.isDraft` to `agents.update()`.
- Changed `request.searchRequest.sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.search.queryasadmin()`.
- Changed `response.results[].structuredResults[].team.emails[]` on `client.search.queryasadmin()`.
- Changed `response.results[]` on `client.search.retrievefeed()`.
- Changed `request.teams[].emails[]` on `indexing.people.bulkindexteams()`.
- Changed `request.team.emails[]` on `indexing.people.indexteam()`.
- Changed `response.metadata.lastVerifier.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.verification.verify()`.
- Changed `response.documents[].metadata.lastVerifier.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.verification.list()`.
- Changed `response.metadata.lastVerifier.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.verification.addreminder()`.
- Changed `request.updateShortcutRequest.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.update()`.
- Changed `response.shortcut.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.update()`.
- Changed `response.shortcuts[].addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.list()`.
- Changed `response.shortcut.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.retrieve()`.
- Changed `request.createShortcutRequest.data.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.create()`.
- Changed `response.shortcut.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.shortcuts.create()`.
- Changed `response.results[].relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.entities.readpeople()`.
- Changed `response.results[].relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.entities.list()`.
- Changed `request.searchRequest.sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.search.query()`.
- Changed `response.results[].structuredResults[].team.emails[]` on `client.search.query()`.
- Changed `request.recommendationsRequest.sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.search.recommendations()`.
- Changed `response.results[].structuredResults[].team.emails[]` on `client.search.recommendations()`.
- Changed `response.collection.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.additems()`.
- Changed `response.results[].document.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.search.autocomplete()`.
- Changed `response.attribution.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.pins.create()`.
- Changed `request.createAnnouncementRequest.body.structuredList[].document.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.announcements.create()`.
- Changed `response.body.structuredList[].document.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.announcements.create()`.
- Changed `request.updateAnnouncementRequest.body.structuredList[].document.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.announcements.update()`.
- Changed `response.body.structuredList[].document.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.announcements.update()`.
- Changed `request.createAnswerRequest.data.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.create()`.
- Changed `response.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.create()`.
- Changed `request.editAnswerRequest.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.update()`.
- Changed `response.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.update()`.
- Changed `response.answerResult.answer.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.retrieve()`.
- Changed `response.answerResults[].answer.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.answers.list()`.
- Changed `request.chatRequest.messages[].citations[].sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.chat.create()`.
- Changed `response.messages[].citations[].sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.chat.create()`.
- Changed `request.getChatRequest` on `client.chat.retrieve()`.
- Changed `response` on `client.chat.retrieve()`.
- Changed `error.createdBy.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.chat.retrieve()`.
- Changed `response.chatResults[].chat.createdBy.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.chat.list()`.
- Changed `request.chatRequest.messages[].citations[].sourceDocument.metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.chat.createstream()`.
- Changed `response.workflow.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.agents.create()`.
- Changed `response.collection.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.deleteitem()`.
- Changed `response.pins[].attribution.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.pins.list()`.
- Changed `response.collection.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.retrieve()`.
- Changed `response.workflowResult.workflow.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.agents.import()`.
- Changed `request.editCollectionRequest.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.update()`.
- Changed `response.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.update()`.
- Changed `response.collection.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.updateitem()`.
- Changed `request.createCollectionRequest.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.create()`.
- Changed `response.union(class (0)).collection.addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.create()`.
- Changed `response.collections[].addedRoles[].person.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.collections.list()`.
- Changed `response.documents.Map<DocumentOrError>.union(Document).metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.documents.retrieve()`.
- Changed `response.documents[].metadata.author.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.documents.retrievebyfacets()`.
- Changed `response.gleanAssist.activityInsights[].user.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.insights.retrieve()`.
- Changed `response.searchResponse.results[].structuredResults[].team.emails[]` on `client.messages.retrieve()`.
- Changed `response.attribution.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.pins.update()`.
- Changed `response.pin.attribution.relatedDocuments[].results[].structuredResults[].team.emails[]` on `client.pins.retrieve()`.
- Changed `request` on `agents.search()`.
- Changed `response` on `agents.search()`.
- Changed `response.results[].reason` on `triggers.searchpresetevents()`.
- Changed `response.results[].reason` on `triggers.searchevents()`.
- Changed `request.feedback1` on `client.activity.feedback()`.

## Source

- [Release notes](https://github.com/gleanwork/api-client-typescript/releases/tag/v0.22.0)
