# V6 requirements baseline

Status: pre-implementation

The detailed product checklist is in `MASTER_FEATURE_CHECKLIST.md`. This document adds traceable identifiers and release-level acceptance criteria.

## Product and interface

- **UI-001** One permanent plugin navigation entry. Acceptance: one Stash Plugin Hub entry exists after reload; all current tools are reachable from its dashboard.
- **UI-002** Secondary pages use supported Stash route registration. Acceptance: browser back/forward works and no duplicate global controls appear.
- **UI-003** Responsive accessible UI. Acceptance: keyboard-only workflows, visible focus, labelled controls/errors, sufficient contrast, and usable layouts at 320, 768, and 1440 CSS pixels.
- **UI-004** Central job monitor. Acceptance: every noticeable operation shows name, stage, completed/total, elapsed time, errors/skips, cancellation, and terminal state.
- **UI-005** Central approval queue. Acceptance: proposals support approve, edit, reject, defer, evidence inspection, and batch selection.

## Safety and persistence

- **SAFE-001** Preview before mutation. Acceptance: previews perform zero filesystem or performer mutations.
- **SAFE-002** Transaction journal. Acceptance: every mutation records intention, before state, after state, checkpoints, outcome, and recovery data independently from display logs.
- **SAFE-003** Cancellation. Acceptance: stop prevents new scheduling, settles active work safely, records completed work, and leaves resumable state.
- **SAFE-004** Idempotency. Acceptance: reruns do not duplicate performers, URLs, metadata mutations, moves, renames, retries, or migrations.
- **SAFE-005** Path security. Acceptance: traversal, unsafe symlinks, invalid destinations, collisions, inaccessible/read-only paths, and path-length violations are rejected safely.
- **SAFE-006** Recovery. Acceptance: interrupted operations resume or roll back from durable checkpoints without database/filesystem divergence.
- **SAFE-007** Backup gate. Acceptance: high-risk bulk mutation requires a verified backup acknowledgement and recoverability check.

## Logging and diagnostics

- **LOG-001** Structured verbose logging. Acceptance: Trace, Debug, Information, Warning, Error, and Critical records include required correlation, stage, entity, worker, GraphQL, timing, result, and redacted diagnostic data.
- **LOG-002** Log UI and export. Acceptance: display size/count/location/last-write/verbosity; search/filter/copy; export visible/all TXT; clear display/stored logs separately.
- **LOG-003** Rotation. Acceptance: bounded size and retention with protected transaction journals.
- **LOG-004** Diagnostic bundle. Acceptance: export version, environment, redacted configuration, operation history, sanitised logs, errors, and compatibility data without secrets.

## Integrity, enrichment, and matching

- **INT-001** Filesystem-to-Stash reconciliation. Acceptance: report missing, stale, unindexed, and orphaned items without mutation.
- **INT-002** Broken media scan. Acceptance: FFprobe detects unreadable files, invalid duration, absent streams, and incomplete media.
- **INT-003** Folder/path/storage preflight. Acceptance: policy, permissions, capacity, path length, naming, filesystem and network-storage risks are reported.
- **META-001** Completeness/freshness/provenance. Acceptance: scored findings include source, retrieval time, transformation, previous/new values, confidence, and approval.
- **META-002** Deterministic matching. Acceptance: manual override > verified external ID > exact identifier > exact name > approved high-confidence fuzzy > review; identical input yields identical result.
- **META-003** Conflict resolution. Acceptance: no silent overwrite; field-level keep/replace/append decisions preserve originals and are journalled.
- **META-004** Dynamic scraper discovery. Acceptance: supported installed performer scrapers are discovered and schema/URL capabilities validated.
- **FACE-001** Non-protected visual proposals. Acceptance: only approved hair/eye/facial-hair/hair-length/glasses/tattoo/piercing/configured appearance outputs are available.
- **FACE-002** Prohibited inference. Acceptance: protected/sensitive attribute configuration, inference, filtering, and writes are blocked and tested.
- **FACE-003** Evidence and approval. Acceptance: multiple deduplicated quality-checked images, per-image/aggregate confidence, conflicts, model/version and source evidence are shown; no write occurs without approval.
- **FACE-004** Verified performer update. Acceptance: schema introspection precedes mutation; populated fields are not silently replaced; post-write re-read matches approved value.

## Organise, merge, review, and duplicates

- **ORG-001** Physical folder/performer merge. Acceptance: selected records and files consolidate into the retained location with preview, collision safety, reconciliation, rescan, journal and undo.
- **ORG-002** ORGANISER naming. Acceptance: approved recursive collection, rename, flatten, first-folder gate and empty-folder cleanup behave deterministically.
- **KEEP-001** KEEPER folder/media review. Acceptance: folder and individual-media modes provide Keep Left/Right/Both, Skip, Defer, grouped/flat libraries, persisted decisions and safe recovery.
- **DUP-001** Exact duplicates. Acceptance: content hashes identify exact matches before perceptual processing.
- **DUP-002** Near-duplicate video/image review. Acceptance: cached fingerprints, duration/resolution/frame evidence and configurable scores produce reviewable groups without automatic deletion.

## Conversion and acceleration

- **CONV-001** Safe FFmpeg conversion. Acceptance: recursive preview; remux/stream-copy first; temp output; FFprobe validation; source replacement only after validation; failure retains original.
- **GPU-001** Capability-tested acceleration. Acceptance: Intel QSV, AMD AMF, NVIDIA NVENC and CPU fallback are offered only after real capability tests; selected/fallback engine is logged.
- **PERF-001** Bounded workers. Acceptance: separate configured limits for filesystem, analysis, GraphQL and encoders with backpressure and bounded queue.
- **PERF-002** Resource throttling. Acceptance: concurrency reduces at configured CPU/GPU/memory/disk/free-space thresholds.

## Packaging, security, testing, and governance

- **ENV-001** Compatibility matrix. Acceptance: only actually tested Stash, browser, Python, container, architecture and filesystem combinations are marked supported.
- **SEC-001** Supply-chain controls. Acceptance: pinned dependencies/actions, hashes, lockfiles, vulnerability/secret/licence scans, SBOM, notices and no unresolved critical vulnerability.
- **TEST-001** Automated coverage. Acceptance: syntax/import/lint/static/unit/integration/GraphQL/manifest/UI/accessibility/error/retry/cancel/filesystem/migration/performance/property/fuzz/regression suites execute with retained evidence.
- **TEST-002** Real integration. Acceptance: clean install, upgrade, startup, target-container workflows, interruption/recovery, rollback and uninstall are evidenced.
- **REL-001** Reproducible package. Acceptance: clean build produces installable archive, manifest, index, checksum, SBOM, notices and documented unavoidable nondeterminism.
- **DOC-001** Professional documentation. Acceptance: README, installation, configuration, manual, troubleshooting, architecture, dependency register, attribution, security, development status, testing, compatibility, changelog, limitations, upgrade/migration/rollback/uninstall and release evidence are current.
- **GOV-001** Repository governance. Acceptance: contributing, security, support, issue/PR templates, CODEOWNERS decision, release process, ADRs and requirement-linked commits exist.

No application implementation may be marked complete until every applicable acceptance criterion has evidence.