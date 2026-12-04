# Changelog

All notable user-visible changes to Stash Plugin Hub are recorded here.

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

The persistent UI now converts mode, acceptance, threads, and existing-cover settings into `PluginArgInput` records before calling `runPluginTask`.

### Documentation

- Added a full `USER_MANUAL.md` covering installation, operation, safety, troubleshooting, limitations, and the GraphQL 400 correction.
- Updated development status and issue tracking with the observed runtime failure and correction.

## 5.0.0

### Added

- Persistent Face To Cover page at `/plugins/stash-plugin-hub/face-to-cover`.
- Preview, Apply, and Undo Last Run controls.
- Face acceptance and worker-thread controls.
- Optional replacement of existing covers.
- Persistent submitted job ID and local run history across browser refreshes.
- Dedicated navigation button for Face To Cover.

### Why

Running Face To Cover only as a transient Stash task caused its visible job entry to disappear after a page refresh. The permanent page keeps the controls, submitted job reference, and local history available in the plugin UI.

### How

The UI submits Stash `runPluginTask` GraphQL mutations to the existing Python raw-interface task backend. User settings and submitted job information are stored in browser local storage.

### Limitations

- The persistent page stores the submitted job reference but does not yet reconstruct full server-side progress after reload.
- Runtime verification still needs to be completed against the installed Stash instance.

## 4.1.0

### Changed

- Incremented the manifest version and changed the description to force a visible source refresh and package rebuild.

## 4.0.0

### Added

- Converted Face To Cover from a Tkinter desktop workflow into a headless Stash external task backend.
- Added Preview, Apply, and Undo Last Run tasks.
- Added recursive configured-library scanning.
- Added OpenCV face detection, selectable acceptance level, concurrent processing, safe cover backup, resume data, and undo data.

## 3.0.0

### Added

- Metadata completeness, duplicate, URL, and external-ID audits.
- Search, selection, CSV export, and JSON export.

## 2.0.0

### Added

- Performer creation, metadata URLs, concurrent processing, safe stop, and database backup request.

## 1.0.0

### Added

- Initial repository, UI package, build workflow, and GitHub Pages deployment.
