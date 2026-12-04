# V6 implementation plan

Status: pre-implementation. Batches do not proceed until their target-environment inputs and dependency decisions are complete.

## Batch 0: environment and repository baseline

- IDs: ENV-001, SEC-001, DOC-001, GOV-001, REL-001.
- Files: governance docs, CI, evidence templates, lockfiles, compatibility matrix.
- Reuse: official Stash validator patterns and security tooling after audit.
- Tests: current clean build, manifest validation, secret scan, dependency/licence baseline.
- Rollback: documentation/CI-only revert.

## Batch 1: one-screen UI consolidation

- IDs: UI-001, UI-002, UI-003.
- Files: manifest, current three JS entry points, CSS, UI tests.
- Reuse: official Stash route registration and host React/Bootstrap/Apollo libraries.
- New: dashboard shell and route registry.
- Tests: exactly one permanent entry, existing workflows reachable, keyboard/focus/contrast/responsive/browser regression.
- Risk: current routes or task controls become inaccessible.
- Rollback: retain old files behind one release branch; manifest revert.

## Batch 2: state, jobs, logs and preflight

- IDs: UI-004, SAFE-001..007, LOG-001..004, PERF-001..002.
- Files: backend dispatcher, state/journal/log modules, dashboard pages, migrations, tests.
- Reuse: SQLite, Stash job/log protocol, standard logging/security tools.
- Tests: migration, corruption, interruption at every checkpoint, stop/resume, rotation, redaction, bounded queues, resource thresholds.
- Risk: corrupted state or deadlock.
- Rollback: versioned backup plus prior worker/UI.

## Batch 3: integrity and metadata services

- IDs: INT-001..003, META-001..004.
- Reuse: official GraphQL schema, FFprobe, audited scraper discovery/helpers.
- Tests: empty/large/Unicode/deep/read-only/network/interrupted libraries, malformed GraphQL/URLs, match determinism and conflicts.
- Risk: false findings or accidental mutation; first delivery remains read-only.

## Batch 4: visual attribute proposals

- IDs: FACE-001..004.
- Reuse: selected locally executed model/runtime only after model/data/licence audit.
- New: allowlist, evidence quality/deduplication, confidence aggregation, review and verified mutation.
- Tests: prohibited-output enforcement, low-quality/conflicting evidence, no-write without approval, concurrent performer edit, mutation rollback.
- Risk: inaccurate or sensitive inference; module defaults disabled until validated.

## Batch 5: merge, ORGANISER, KEEPER and duplicates

- IDs: ORG-001..002, KEEP-001, DUP-001..002.
- Reuse: audited algorithms and concepts from supplied ORGANISER/KEEPER sources and licence-compatible duplicate projects.
- Tests: grouped/flat libraries, collisions, case-only/Unicode names, symlinks, first-folder gate, quarantine, stop at each stage, resume, undo, Stash reconciliation.
- Risk: data loss; destructive apply blocked until full preview and recovery tests pass.

## Batch 6: conversion and GPU

- IDs: CONV-001, GPU-001.
- Reuse: FFmpeg/FFprobe.
- Tests: remux/encode matrix, Intel/AMD/NVIDIA/CPU detection and fallback, corrupt inputs, temp/output validation, disk exhaustion, stop/resume.
- Risk: source loss or incompatible output; original retained until verified.

## Batch 7: final integration and release

- IDs: TEST-001..002, REL-001 and every requirement.
- Run full mapping, clean install, supported upgrades, migration failure, target container, realistic libraries, browser/accessibility, performance, security/licence/dependency scans, dead-code audit, reproducibility, SBOM/checksum and release-archive verification.
- Release only if every requested row is COMPLETED/PASSED/PASSED. Otherwise publish development status and exact percentage, not a release.