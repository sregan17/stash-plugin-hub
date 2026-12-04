# Changelog

All notable user-visible changes to Stash Plugin Hub are recorded here.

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

### Why

The installed plugin was not showing the Face To Cover integration after an update.

## 4.0.0

### Added

- Converted Face To Cover from a Tkinter desktop workflow into a headless Stash external task backend.
- Added Preview, Apply, and Undo Last Run tasks.
- Added recursive configured-library scanning.
- Added OpenCV face detection, selectable acceptance level, concurrent processing, safe cover backup, resume data, and undo data.

### Why

Face To Cover needed to become part of Stash Plugin Hub rather than remain a separate desktop application.

### How

Stash invokes `face_to_cover.py` through the raw external-plugin interface. The script reads task arguments from standard input and returns task output as JSON.

## 3.0.0

### Added

- Metadata completeness audit.
- Duplicate performer detection.
- URL audit.
- Missing external-ID audit.
- Search, selection, CSV export, and JSON export.
- Dedicated audit tools page.

## 2.0.0

### Added

- Performer creation from first-level library folders.
- Exact name and alias matching.
- GEVI, IAFD, and ManyVids URL enrichment.
- Reddit profile URL support.
- Concurrent processing.
- Safe stop control.
- Database backup request before writes.

## 1.0.0

### Added

- Initial Stash Plugin Hub repository, UI package, build workflow, and GitHub Pages source deployment.
