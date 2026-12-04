# Stash Plugin Hub

Stash Plugin Hub combines performer creation, metadata auditing, and Face To Cover tools inside Stash.

## Pages

### Performer creator

- Select a configured Stash library.
- Scan first-level folders.
- Review existing, missing, and ambiguous performers.
- Select metadata URL sources and worker count.
- Create selected missing performers and add verified URLs.
- Stop safely without starting further queued performers.

### Audit tools

- Metadata completeness audit.
- Duplicate detection by names, aliases, and shared URLs.
- Malformed and duplicate URL audit.
- Missing external-ID audit.
- Search and CSV/JSON export.

### Face To Cover

- Persistent control page inside the plugin.
- Preview changes before writing.
- Apply face-selected `cover.jpg` files recursively.
- Configure face acceptance, worker threads, and existing-cover replacement.
- Undo the most recent apply run.
- Retain the submitted job ID and local run history after page refresh.

## Safety behaviour

- Performer writes request a Stash database backup first.
- Ambiguous performer matches are skipped.
- Existing performer URLs are preserved.
- Face To Cover Preview does not modify files.
- Replaced covers are backed up for Undo Last Run.
- Resume data is written by the Face To Cover backend.

## Runtime requirements

Face To Cover requires Python 3, OpenCV, and NumPy in the environment where Stash executes plugin tasks.

## Known limitations

- Full server-side job progress is not yet reconstructed after browser refresh.
- Audit tools are currently read-only.
- Live installation and end-to-end Face To Cover validation remain required before the integration is considered complete.

See the repository `README.md`, `CHANGELOG.md`, and `DEVELOPMENT_STATUS.md` for full implementation history, rationale, architecture, progress, and release gates.
