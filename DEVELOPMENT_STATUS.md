# Development status

Last updated: 4 December 2026

## Status summary

Stash Plugin Hub is in active development. The repository contains the performer creator, metadata audit tools, and Face To Cover integration. Source implementation is committed; end-to-end validation on the installed Stash instance remains outstanding.

## Completed

| Area | Status | What was implemented | Why | How |
|---|---|---|---|---|
| Performer folder scan | Implemented | First-level folder discovery and existing-performer matching | Avoid duplicate performer creation | Stash GraphQL directory and performer queries with normalised name and alias matching |
| Performer creation | Implemented | Selected missing performers can be created | Convert library folder structure into usable Stash performer records | `performerCreate` GraphQL mutation after a database backup request |
| Metadata URLs | Implemented | GEVI, IAFD, ManyVids, and Reddit URL support | Attach useful external performer references | Installed scraper discovery, exact name/alias matching, URL format validation, and URL-preserving performer updates |
| Concurrent processing | Implemented | Selectable workers and safe stop | Improve throughput without starting further work after cancellation | Bounded asynchronous worker queue with cooperative stop checks |
| Metadata audits | Implemented | Completeness, duplicates, URL issues, and missing external IDs | Identify data-quality problems before destructive repair features are added | Read-only GraphQL inventory and client-side analysis |
| Audit exports | Implemented | CSV and JSON export | Preserve findings for review or external processing | Browser-generated downloads |
| Face To Cover backend | Implemented | Preview, Apply, Undo, recursive scan, face threshold, workers, backup, resume, and undo state | Bring the desktop Face To Cover workflow into Stash Plugin Hub | Python raw-interface task using OpenCV and NumPy |
| Face To Cover page | Implemented | Permanent controls, job reference, and local history | Prevent the workflow from appearing to vanish after browser refresh | Registered plugin route plus local-storage persistence and `runPluginTask` mutation |
| Packaging | Implemented | ZIP and source index generation | Allow installation and updates through Stash | `build_site.sh` and GitHub Pages deployment workflow |
| Documentation | Implemented | README, changelog, and this status document | Keep scope, rationale, implementation, limits, and progress visible in the repository | Documentation changes committed alongside source |

## Partially implemented

| Area | Current state | Remaining work |
|---|---|---|
| Persistent job monitoring | Submitted job ID and local history survive refresh | Query the Stash job queue and restore live state, progress, completion, failure, and cancellation after reload |
| Resume | Python backend writes resume state | Validate recovery after an interrupted Stash task and ensure pending-folder calculation is exact under concurrent completion |
| Stop | Performer creator has cooperative stop; Stash can stop external tasks | Add an explicit Stop control on the Face To Cover page and verify process termination and resume-state integrity |
| Face detection parity | Core OpenCV detection is present | Restore the desktop application's DNN fallback, profile-face checks, eye validation, persistent detection cache, and live worker adjustment |
| Run history | Browser-local submission history is present | Persist authoritative run results and counts on the server side |
| Audit remediation | Findings can be reviewed and exported | Add previewed repair, merge, URL cleanup, and metadata enrichment actions with undo |

## Not implemented

- Full-field performer enrichment with source-by-source approval.
- Performer image discovery and selection.
- Duplicate merge workflow.
- URL reachability and redirect checks.
- Dynamic UI controls for every compatible installed scraper.
- Bulk performer editor.
- Server-side saved presets.
- Authoritative server-side run history.
- Automated unit, integration, and browser tests.
- Continuous validation against a live Stash instance.

## Validation record

### Verified from repository state

- Plugin manifest registers all three UI scripts and the Python backend.
- Manifest declares Preview, Apply, and Undo Last Run tasks.
- Build workflow watches `plugins/**` and packages the plugin directory.
- Version 5.0.0 source is committed to `main`.

### Not yet verified

- Successful GitHub Pages deployment of the latest commit.
- Stash update installs the latest ZIP rather than a cached package.
- All three plugin routes render after Stash reload.
- Face To Cover task launches successfully in the target container.
- Python, OpenCV, and NumPy are available where Stash executes the task.
- Preview produces correct results without modifying files.
- Apply, Stop, Resume, and Undo preserve data in real library tests.

## Release gate

A release must not be described as fully complete until all of the following pass:

1. Source index exposes the new version and SHA-256.
2. Stash installs that version.
3. Plugins reload without manifest or JavaScript errors.
4. Performer, audit, and Face To Cover pages render.
5. Preview completes without file changes.
6. Apply changes only approved targets.
7. Stop leaves a valid resume checkpoint.
8. Resume skips completed folders.
9. Undo restores every changed file.
10. Logs contain clear start, progress, completion, stop, and failure messages.

## Current completion assessment

- Source implementation for the requested persistent Face To Cover integration: **implemented**.
- Deployment and live-runtime validation: **not yet verified**.
- Broader improvement plan: **partially implemented**.

## Documentation standard for future changes

Every meaningful change should update:

- `README.md` when product behaviour or installation changes.
- `CHANGELOG.md` with what changed, why, and how.
- `DEVELOPMENT_STATUS.md` with implementation and validation state.
- A GitHub issue when work remains, including acceptance criteria and test evidence.
