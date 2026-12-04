# Stash Plugin Hub master feature checklist

Last updated: 4 December 2026

## Product directive

- [ ] Expose exactly one permanent Stash Plugin Hub control screen.
- [ ] Open detailed workflows as secondary pages from that screen, without additional permanent navigation entries.
- [ ] Make library enrichment, navigation, organisation, safety, and control the acceptance test for every feature.
- [ ] Feed every workflow into one job monitor, approval queue, run history, recovery centre, and verbose log viewer.

## Release 1: safe unified foundation (P0)

### Unified control surface
- [ ] Replace the three permanent app sections with one dashboard entry.
- [ ] Add tool cards for Performer Enrichment, Library Integrity, Merge and Organise, KEEPER Review, Conversion, Face To Cover, Logs, and Recovery.
- [ ] Add global job status, progress, pause, safe stop, resume, and failure summary.
- [ ] Preserve state across browser refresh using authoritative server-side job data where available.

### Preflight and safety
- [ ] Verify Stash connectivity and introspect the installed GraphQL schema.
- [ ] Verify source and destination paths, permissions, free space, FFmpeg, FFprobe, GPU encoders, dependencies, and recovery settings.
- [ ] Add preview-only mode and before/after plans for every mutating tool.
- [ ] Add transaction journals independent from display logs.
- [ ] Add backup prompt, collision prevention, post-operation verification, retry, and eligible undo.
- [ ] Require explicit confirmation before destructive or bulk operations.

### Verbose logging
- [ ] Default to verbose logging with Trace, Debug, Information, Warning, Error, and Critical levels.
- [ ] Include timestamp/timezone, run/job IDs, tool, workflow, stage, source/destination, entity ID, worker ID, encoder/GPU engine, GraphQL operation, result, duration, error type, and diagnostics.
- [ ] Show log size, record count, verbosity, file location, and last-write time.
- [ ] Export visible or complete logs to TXT.
- [ ] Clear display or stored log separately, with confirmation for stored logs.
- [ ] Preserve transaction journals when clearing logs.
- [ ] Add open-location, copy, search, severity/tool/run/status filters, rotation, and retention controls.

### Worker and resource control
- [ ] Separate limits for filesystem jobs, analysis workers, GraphQL requests, and encoders.
- [ ] Add resource-aware throttling for CPU, GPU, memory, disk latency, and free space.
- [ ] Add priority queue, pause/resume, safe stop, checkpoints, and interrupted-run recovery.

## Release 2: library integrity and metadata enrichment (P1)

### Filesystem and media integrity
- [ ] Reconcile filesystem files with Stash records.
- [ ] Find missing files, stale paths, unindexed media, and orphaned records.
- [ ] Scan broken media with FFprobe for unreadable files, invalid duration, absent streams, and incomplete files.
- [ ] Audit folder structure, path length, invalid names, permissions, and storage requirements.
- [ ] Add smart collections for unresolved integrity findings.

### Metadata enrichment
- [ ] Score completeness for performers, scenes, folders, images, URLs, and relationships.
- [ ] Discover compatible installed scrapers dynamically.
- [ ] Add metadata freshness checks, source provenance, alias normalisation, URL health, and field-level conflict resolution.
- [ ] Never overwrite populated metadata automatically.
- [ ] Add a batch approval queue with approve, edit, reject, and defer actions.

### Visual attribute enrichment
- [ ] Estimate only approved non-protected visible characteristics: hair colour, eye colour, facial-hair presence/style, hair length, glasses, visible tattoos, visible piercings, and configurable appearance tags.
- [ ] Never infer ethnicity, gender identity, health, disability, sexual orientation, or other protected/sensitive characteristics.
- [ ] Analyse multiple representative images and retain evidence references.
- [ ] Record per-image and aggregate confidence, evidence count, conflicts, model/version, and analysis time.
- [ ] Classify results as likely stable metadata, current appearance, or observed feature.
- [ ] Require approval before updating Stash.
- [ ] Write approved values only after schema introspection confirms supported performer fields or configured custom fields.

## Release 3: merge, organise, and KEEPER review (P1)

### Folder and performer merge
- [ ] Merge performer records and physically consolidate files into the selected retained folder.
- [ ] Rename parent folders and files using approved ORGANISER rules.
- [ ] Support recursive flattening, grouped and flat libraries, collision-safe names, empty-folder cleanup, and a first-folder test gate.
- [ ] Update Stash paths and metadata, then run controlled rescans and reconciliation.
- [ ] Provide complete preview, audit journal, safe stop, resume, verification, and undo.

### KEEPER integration
- [ ] Support folder-level and individual-media review.
- [ ] Provide Keep Left, Keep Right, Keep Both, Skip, and Defer.
- [ ] Apply folder decisions to the full review unit and relevant subfolders.
- [ ] Combine related picture, video, and other category folders for grouped review units.
- [ ] Persist decisions and resume position.
- [ ] Use exact hashes before similarity analysis.
- [ ] Route removals through the configured recovery policy rather than immediate permanent deletion.

### Duplicate review
- [ ] Detect exact duplicates with hashes.
- [ ] Detect near-duplicate videos using fingerprints, duration, resolution, and selected frames.
- [ ] Group visually similar or recompressed images.
- [ ] Score merge candidates using names, aliases, URLs, metadata, folders, and media evidence.

## Release 4: conversion, GPU, and discovery (P2)

### FFmpeg conversion
- [ ] Recursively scan configured libraries.
- [ ] Allow approved input formats and target profiles.
- [ ] Attempt stream copy/remux before encoding.
- [ ] Write temporary outputs and validate with FFprobe before replacing originals.
- [ ] Preserve originals after any conversion or validation failure.
- [ ] Detect existing valid outputs and support preview, safe stop, resume, retry, and detailed history.

### GPU support
- [ ] Detect and test Intel QSV, AMD AMF, NVIDIA NVENC, and CPU fallback.
- [ ] Provide automatic, manual, and CPU-only modes.
- [ ] Use GPU acceleration only after a real capability test.
- [ ] Display engine, utilisation, worker allocation, and fallback state.
- [ ] Evaluate supported GPU acceleration separately for conversion, image analysis, face analysis, and similarity processing.

### Navigation and discovery
- [ ] Add related-content suggestions, library map, saved searches, presets, and before/after comparisons.
- [ ] Add scheduled read-only audits and explicitly approved maintenance presets.

## Release gates applying to every release

- [ ] Scope mapped to requirements and acceptance criteria.
- [ ] No user-visible operation lacks live human-readable stage/status, progress/activity, and completion/cancellation/failure feedback.
- [ ] Syntax, import, startup, UI route, callback, deferred-worker, GraphQL, filesystem, database, stop, resume, undo, packaging, and regression tests completed.
- [ ] Physical-file-present, database-evidence-only, and no-evidence states tested where applicable.
- [ ] README, user manual, architecture, changelog, development status, troubleshooting, limitations, validation evidence, and remaining work updated.
- [ ] Secret scan completed.
- [ ] Exact implemented, partial, unimplemented, and tested lists published with an honest completion percentage.
- [ ] No release described as complete while requested scope remains unfinished or unverified.
