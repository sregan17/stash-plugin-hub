# Stash Plugin Hub user manual

## Purpose

Stash Plugin Hub provides three permanent work areas inside Stash:

1. Performer creation and metadata URLs.
2. Performer metadata audits.
3. Face To Cover management.

## Installation and update

1. In Stash, open **Settings > Plugins**.
2. Add the source `https://<scrubbed-url-domain>/stash-plugin-hub/main/index.yml%60 if it is not already configured.
3. Install or update **Stash Plugin Hub**.
4. Select **Reload Plugins**.
5. Refresh the browser page.
6. Confirm the installed version is **5.1.0** or later.

## Face To Cover

### Preview

Preview scans configured Stash library roots recursively, evaluates candidate images for faces, and reports what would be selected. Preview must not rename, move, replace, or delete image files.

### Apply

Apply performs the same scan and moves the selected image to `cover.jpg`. When replacement of existing covers is enabled, the previous cover is moved to a uniquely named backup before the selected image is moved.

### Undo Last Run

Undo reverses file changes recorded by the latest Apply run. Do not manually move or rename generated covers or backups before using Undo.

### Controls

- **Face acceptance:** higher values require a stronger face match.
- **Worker threads:** maximum concurrent folder operations.
- **Include and replace existing cover.jpg:** when disabled, folders with existing covers are skipped.

### Persistent state

The page stores the selected settings, latest submitted Stash job ID, status message, and submission history in browser local storage. This prevents the control-page history from disappearing after refresh. It does not yet replace authoritative server-side job monitoring.

## Troubleshooting

### GraphQL HTTP 400 when starting Preview, Apply, or Undo

Version 5.0.0 sent task arguments as a generic `Map` GraphQL variable. Stash expects `args_map` as a list of `PluginArgInput` values, with typed values for strings, integers, and booleans. Update to 5.1.0 or later, reload plugins, and refresh the browser.

Version 5.1.0 also displays the GraphQL response body when a request fails, rather than reporting only the HTTP status.

### No job ID returned

Confirm the installed plugin is enabled and reloaded. Confirm the manifest exposes the Face To Cover tasks under **Settings > Tasks**.

### Python/OpenCV/NumPy error

The Python backend executes where Stash runs. Python 3, OpenCV, and NumPy must therefore be available in that environment.

### Controls visible but task does not run

Check the Stash server log for the task start and Python process error. The browser UI only submits the task; the backend performs file access and face detection.

## Safety

- Run Preview first.
- Keep existing-cover replacement disabled until Preview has been reviewed.
- Apply only after confirming the selected library roots are correct.
- Use Undo before manually reorganising affected image files.
- Maintain a separate media backup for disaster recovery.

## Known limitations

- Full server-side progress is not yet rebuilt after browser refresh.
- The current plugin backend does not yet contain every detector and cache optimisation from the original desktop application.
- Automated browser and live-container tests are not yet implemented.
