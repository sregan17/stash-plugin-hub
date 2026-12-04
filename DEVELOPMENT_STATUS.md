# Development status

Last updated: 4 December 2026

## Current release

Version 5.1.0 remains the latest implemented version. No new application code is represented as complete by this planning change.

## Approved product direction

- Exactly one permanent Stash Plugin Hub control screen.
- Secondary pages may open from that dashboard.
- The complete requested roadmap is recorded in `MASTER_FEATURE_CHECKLIST.md`.
- Release sequencing is recorded in `RELEASE_PLAN.md`.
- Facial attribute governance is recorded in `FACIAL_ATTRIBUTE_APPROVAL_RULES.md`.

## Current planning milestone

- Requirements captured: 100% of the feature list supplied through 4 December 2026.
- Application implementation of the new master roadmap: 0%.
- Documentation/planning deliverables for this milestone: 100%.

## Implemented in version 5.1.0

- Performer folder scanning and creation.
- Exact performer-name and alias matching.
- GEVI, IAFD, ManyVids, and Reddit URL support.
- Concurrent processing and safe stop for performer work.
- Metadata completeness, duplicate, URL, and external-ID audits.
- CSV and JSON audit export.
- Face To Cover Preview, Apply, and Undo task declarations.
- Persistent Face To Cover UI route, settings, job reference, and local history.
- Correct typed GraphQL task-argument encoding.
- GitHub Pages packaging and deployment workflow.

## Partially implemented

- Server-side persistent job monitoring.
- Face To Cover stop control.
- Crash-resume validation under concurrent completion.
- Full detector parity with the desktop application.
- Authoritative server-side run history.
- Audit repair and merge actions.

## Not implemented from the new roadmap

- Single-screen consolidation.
- Central job, approval, recovery, and logging services.
- Facial visual-attribute proposal and approval workflow.
- Full verbose log UI/export/rotation requirements.
- Filesystem reconciliation and integrity tools.
- Physical folder merge and ORGANISER integration.
- KEEPER folder/media workflow.
- FFmpeg conversion integration and complete GPU support.
- Remaining checklist items in `MASTER_FEATURE_CHECKLIST.md`.

## Next implementation target

Release 1 from `RELEASE_PLAN.md`: unified control surface and safety foundation. It must preserve existing features while removing duplicate permanent app sections.

## Release gate

No version is complete until its approved checklist passes syntax, import, startup, UI, callback, deferred-worker, GraphQL, filesystem, database, stop/resume, undo, packaging, regression, and live-environment validation with documented evidence.

## Documentation standard

Every meaningful change must update README, packaged README, user manual, architecture, changelog, development status, troubleshooting, limitations, validation evidence, remaining-work issues, implemented/partial/unimplemented/tested lists, and exact completion percentage.
