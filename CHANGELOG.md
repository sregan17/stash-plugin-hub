# Changelog

All notable user-visible and planning changes to Stash Plugin Hub are recorded here.

## Unreleased

### Planning

- Added the complete master feature checklist covering the unified screen, safety services, verbose logging, integrity, enrichment, visual attributes, duplicate review, physical merging, ORGANISER behaviour, KEEPER review, FFmpeg conversion, GPU support, navigation, scheduling, and release gates.
- Added a four-release priority plan rather than presenting the complete safety-critical scope as one unverified release.
- Added facial attribute approval rules that prohibit protected/sensitive inference and require evidence, confidence, conflict reporting, human approval, schema verification, journalling, and post-write verification.

### Why

The requested expansion combines UI consolidation, metadata mutation, filesystem moves, deletion/recovery decisions, media conversion, computer vision, and concurrent processing. These require explicit safety architecture and staged validation before implementation.

### How

The roadmap is now controlled by `MASTER_FEATURE_CHECKLIST.md`, `RELEASE_PLAN.md`, and `FACIAL_ATTRIBUTE_APPROVAL_RULES.md`. No application code or version number was changed in this planning commit.

## 5.1.0

### Fixed

- Fixed Face To Cover Preview, Apply, and Undo failing with `GraphQL HTTP 400`.
- Changed `runPluginTask` variables from an invalid generic `Map` to `[PluginArgInput!]`.
- Encoded each argument using Stash's typed `PluginValueInput` fields: `str`, `i`, and `b`.
- Changed the plugin ID variable to `ID!`.
- Added GraphQL response-body reporting for actionable failures.

### Why

Stash's GraphQL schema represents plugin task arguments as a list of keyed typed inputs, not an arbitrary JSON object variable. The previous request was rejected before a job could be created.

### How

The persistent UI converts mode, acceptance, threads, and existing-cover settings into `PluginArgInput` records before calling `runPluginTask`.

## 5.0.0

### Added

- Persistent Face To Cover page.
- Preview, Apply, and Undo Last Run controls.
- Face acceptance and worker-thread controls.
- Optional existing-cover replacement.
- Persistent submitted job ID and local run history.

## 4.1.0

- Incremented the manifest version and package description to force a source refresh.

## 4.0.0

- Added the headless Face To Cover task backend and Preview, Apply, and Undo tasks.

## 3.0.0

- Added metadata completeness, duplicate, URL, and external-ID audits with CSV/JSON export.

## 2.0.0

- Added performer creation, metadata URLs, concurrent processing, safe stop, and database backup request.

## 1.0.0

- Added the initial repository, UI package, build workflow, and GitHub Pages deployment.
