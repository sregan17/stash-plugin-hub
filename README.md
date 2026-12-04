# Stash Plugin Hub

A Stash UI plugin that provides a central diagnostics page for plugin-related browser issues.

## Features

- Captures browser errors and unhandled promise rejections while Stash is open.
- Records Stash navigation events.
- Shows PluginApi capability checks.
- Filters, clears, copies and downloads diagnostic logs.
- Keeps diagnostics local to the current browser session.

## Install

In Stash, open **Settings > Plugins > Available Plugins > Add Source** and use:

`https://<scrubbed-url-domain>/stash-plugin-hub/main/index.yml%60

Then install **Stash Plugin Hub** and reload Stash.

## Development

The plugin source is in `plugins/StashPluginHub`. GitHub Actions builds the installable ZIP and publishes the source index.

## Licence

MIT
