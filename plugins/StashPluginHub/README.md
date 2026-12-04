# Stash Plugin Hub

Creates missing male performers from first-level Stash library folders and adds verified performer URLs from exact name or alias matches returned by installed GEVI, IAFD and ManyVids performer scrapers.

## Workflow

1. Open Stash Plugin Hub from the plug button.
2. Select a Stash library.
3. Scan first-level folders.
4. Review the selected rows.
5. Run **Create selected + add URLs**.

The plugin requests a Stash database backup before writing, skips ambiguous local matches, preserves existing URLs and only accepts exact scraper name or alias matches.
