# Release plan

Last updated: 4 December 2026

## Strategy

The requested scope is too large and safety-critical for a single unreviewed release. Delivery is divided into gated releases. Each release must be usable, tested, documented, and honest about remaining work.

## Release 1: unified control and safety foundation

Priority: P0

- One permanent control screen and removal of duplicate permanent app entries.
- Secondary workflow pages opened from the dashboard.
- Central job monitor, approval queue, run history, recovery centre, and log viewer.
- Preflight checks, schema introspection, preview, confirmation, transaction journal, retry, safe stop, pause/resume, and post-operation verification foundations.
- Verbose structured logging, TXT export, search/filter, clear controls, displayed log size, rotation, and retention.
- Central worker manager and resource-aware throttling.
- Preserve all current working features during consolidation.

Release gate: startup and navigation regression tests, no duplicate permanent app sections, existing performer/audit/Face To Cover workflows reachable from the single dashboard, and logging/recovery foundations verified.

## Release 2: integrity and performer enrichment

Priority: P1

- Filesystem-to-Stash reconciliation.
- Broken-media, folder-policy, permission, storage, path-length, and invalid-name audits.
- Metadata completeness, freshness, provenance, aliases, URL health, dynamic scraper discovery, and conflict review.
- Facial attribute proposal engine and approval workflow governed by `FACIAL_ATTRIBUTE_APPROVAL_RULES.md`.
- Batch approval queue and verified GraphQL updates.

Release gate: read-only audit validation, prohibited-attribute tests, no automatic overwrite, evidence-backed proposals, schema introspection, mutation verification, and rollback evidence.

## Release 3: merge, ORGANISER, KEEPER, and duplicates

Priority: P1

- Physical folder/performer merge and ORGANISER-compatible renaming.
- KEEPER folder/media decisions for grouped and flat libraries.
- Exact and near-duplicate review.
- Controlled Stash rescans and full filesystem/database reconciliation.

Release gate: preview, first-folder approval, collision tests, safe stop, resume, undo, grouped/flat library tests, and post-operation hash/path verification.

## Release 4: conversion, GPU, discovery, and scheduling

Priority: P2

- FFmpeg/FFprobe conversion with remux-first behaviour and verified replacement.
- Intel QSV, AMD AMF, NVIDIA NVENC, and CPU fallback capability tests.
- Related-content suggestions, library map, saved searches/presets, and before/after comparison.
- Scheduled read-only audits and approved maintenance presets.

Release gate: encoder fallback matrix, corrupt/unreadable input tests, temporary-output handling, original-retention tests, safe stop/resume, and resource-throttling tests.

## Completion reporting

At each release, publish:

- Implemented items.
- Partially implemented items.
- Unimplemented items.
- Tests performed and evidence.
- Known limitations.
- Exact completion percentage for the approved release scope.
- Remaining work linked to GitHub issues.
