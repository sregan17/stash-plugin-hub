# Development status

Last updated: 4 December 2026

## Current release

Version 5.1.0 fixes the confirmed Face To Cover task-submission failure observed in the installed Stash UI.

## Confirmed runtime evidence

- The persistent Face To Cover route rendered successfully.
- Controls and local run history rendered successfully.
- Preview submission failed before job creation with `GraphQL HTTP 400` on 4 December 2026.
- The history correctly retained the failed submission after refresh.

## Root cause and correction

The 5.0.0 UI declared `$args` as `Map!` and supplied a JavaScript object. Stash's plugin GraphQL schema defines task arguments as `PluginArgInput` records containing typed `PluginValueInput` values. Version 5.1.0 now sends `[PluginArgInput!]`, uses `ID!` for the plugin identifier, and reports the GraphQL response body on failure.

## Implemented

- Performer folder scanning and creation.
- Exact performer-name and alias matching.
- GEVI, IAFD, ManyVids, and Reddit URL support.
- Concurrent processing and safe stop for performer work.
- Metadata completeness, duplicate, URL, and external-ID audits.
- CSV and JSON audit export.
- Face To Cover Preview, Apply, and Undo task declarations.
- Persistent Face To Cover UI route, settings, job reference, and local history.
- Correct typed GraphQL task-argument encoding.
- GitHub Pages packaging and deployment workflow.
- Root README, packaged README, changelog, user manual, development status, and tracked remaining-work issue.

## Partially implemented

- Server-side persistent job monitoring.
- Face To Cover stop control.
- Crash-resume validation under concurrent completion.
- Full detector parity with the desktop application.
- Authoritative server-side run history.
- Audit repair and merge actions.

## Not implemented

- Full-field performer enrichment and image approval.
- Duplicate merge workflow.
- URL reachability checks.
- Dynamic controls for every compatible scraper.
- Bulk performer editor.
- Automated unit, integration, browser, and live-container tests.

## Required validation for 5.1.0

- Confirm the deployed index exposes 5.1.0 and its new checksum.
- Update and reload the plugin in Stash.
- Confirm Preview returns a job ID rather than HTTP 400.
- Confirm Preview performs no writes.
- Confirm dependency failures show actionable details.
- Confirm Apply, stop/recovery, and Undo on a controlled test library.

## Release gate

The Face To Cover integration is not complete until Preview, Apply, Stop/Resume, and Undo pass against the installed Stash environment with recorded evidence.

## Documentation standard

Every meaningful change must update, as applicable:

- Root README.
- Packaged plugin README.
- User manual.
- Changelog with what, why, and how.
- Development status with implemented, partial, missing, and tested work.
- Troubleshooting and known limitations.
- GitHub issue or roadmap item for remaining work.
- Validation results and release evidence.
