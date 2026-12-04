# Stash Plugin Hub

Stash Plugin Hub is a Stash UI extension and external-task package for performer creation, performer metadata maintenance, diagnostics, and face-selected library cover management.

## Current release

**Version:** 5.0.0  
**Status:** Active development

## Why this project exists

The project provides one central place inside Stash for routine performer and plugin maintenance. It replaces separate desktop-only workflows where the same work can be safely exposed through Stash itself.

## Implemented

### Performer creator

- Scans first-level folders from a selected Stash library.
- Matches existing performers by normalised name and aliases.
- Skips ambiguous matches.
- Creates selected missing performers.
- Preserves existing performer URLs.
- Requests a Stash database backup before writes.
- Supports concurrent processing with selectable worker count.
- Provides safe stop behaviour that prevents queued work from starting.

### Metadata URL support

- GEVI performer profiles.
- IAFD person profiles.
- ManyVids profiles.
- Reddit user profiles.
- Exact performer-name or alias matching before accepting scraper results.
- URL format validation for supported sources.

### Performer audit tools

- Metadata completeness audit.
- Duplicate detection using names, aliases, and shared URLs.
- Malformed and duplicate URL audit.
- Missing external-ID audit.
- Searchable findings.
- CSV and JSON exports.

### Face To Cover

- Persistent Face To Cover page inside the plugin UI.
- Preview, Apply, and Undo Last Run actions.
- Configurable face acceptance level.
- Configurable worker threads.
- Optional replacement of existing `cover.jpg` files.
- Recursive processing of configured Stash libraries.
- Face detection using OpenCV.
- Safe backup of replaced covers.
- Resume checkpoint and last-run undo data.
- Persistent current-job reference and local run history across page refreshes.

## Architecture

- `StashPluginHub.js`: performer creation and URL enrichment UI.
- `StashPluginHubTools.js`: performer audit UI.
- `StashPluginHubFaceToCover.js`: persistent Face To Cover control UI.
- `face_to_cover.py`: external raw-interface task backend.
- `StashPluginHub.css`: shared UI styling.
- `StashPluginHub.yml`: plugin manifest, task declarations, and UI registration.
- `build_site.sh`: packages the plugin and generates the source index.
- `.github/workflows/deploy.yml`: publishes the installable source through GitHub Pages.

## Installation

In Stash, open **Settings > Plugins > Available Plugins > Add Source** and add:

`https://<scrubbed-url-domain>/stash-plugin-hub/main/index.yml%60

Install **Stash Plugin Hub**, reload plugins, and refresh the Stash browser page.

## Known limitations

- Face To Cover requires Python 3, OpenCV, and NumPy in the environment where Stash executes plugin tasks.
- Active external Stash jobs are managed by Stash. The plugin records the submitted job ID and local run history, but does not yet reconstruct full server-side progress after a browser reload.
- Performer enrichment currently focuses on URLs; full-field metadata enrichment and image approval are not yet implemented.
- Audit tools are read-only and do not yet apply merge or repair actions.

## Planned work

See `DEVELOPMENT_STATUS.md` for current progress, rationale, implementation notes, validation status, and remaining work.

## Development workflow

1. Update source under `plugins/StashPluginHub`.
2. Update `CHANGELOG.md` and `DEVELOPMENT_STATUS.md` in the same change.
3. Increment the manifest version for user-visible changes.
4. Commit with a concise imperative summary.
5. Verify the GitHub Pages deployment.
6. Update Stash, reload plugins, and perform a browser smoke test.

## Licence

MIT
