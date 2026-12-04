# Existing technology audit

Status: initial audit. Every adopted component still requires exact version, commit, licence file, vulnerability and transitive-dependency verification before implementation.

## Official Stash platform

- **stashapp/stash**: official server, GraphQL schema and UI plugin API. Licence: AGPL-3.0. Decision: **adopt official interfaces**; avoid direct database access. Risk: documented UI Plugin API is experimental and may change. Pin supported Stash versions and use schema introspection.
- **stashapp/CommunityScripts**: community plugin repository with schema validation, examples and active plugins. Licence: repository AGPL-3.0; individual bundled notices must still be checked. Decision: **audit and adapt patterns only where licence-compatible**.
- **CommunityScriptsUILibrary**: GraphQL/configuration helper functions. Decision: **evaluate adaptation** versus direct official `PluginApi.GQL`/StashService use; reject if it adds a global dependency or duplicates official API.

## Stash-specific candidates

- **CommunityScripts Visage/LocalVisage**: facial recognition/identification workflows. Decision: audit exact current source before selecting any identity/evidence pipeline. Do not copy until per-file licences and model licences are confirmed.
- **CommunityScripts DupFileManager**: duplicate metadata merge and file decisions. Decision: adapt only safe review concepts; permanent-delete defaults and direct helper coupling require rejection or substantial hardening.
- **WithoutPants/stash-plugin-duplicate-finder**: VTT sprite perceptual hashes, cache and stop-file cancellation; AGPL-3.0. Decision: evaluate algorithm/service integration; licence implications require preserving AGPL obligations if code is adapted.
- **zzzinsCode DupeFinder**: client duplicate/multi-file review. Decision: reject direct reuse for destructive paths because its documented deletes are permanent and it relies on a floating UI/MutationObserver pattern contrary to the one-screen and official-route requirements.

## Generic media candidates

- **FFmpeg/FFprobe**: mature media inspection, remux and conversion. Decision: adopt external binaries with runtime capability tests and pinned container package/build evidence.
- **VidDup**: xxHash3, duration grouping, multi-frame pHash, SQLite cache, report generation; MIT. Decision: evaluate adapting fingerprint/cache concepts. Concerns: young project, bundled FFmpeg strategy may conflict with container policy, exact dependency and benchmark review required.
- **videohash**: near-duplicate perceptual video hashing. Decision: compare against VidDup and Stash sprite hashing before selection.
- **send2trash**: recovery-bin abstraction. Decision: likely reject for server/NAS containers unless target filesystem behaviour is proven; prefer configurable quarantine with atomic same-filesystem move.

## Facial visible-attribute candidates

- **vnuczek/face-attribute-classifier**: focused eyeglasses/mustache/beard/hat classification with tests; exact licence and model/data terms must be verified before adoption. Decision: candidate for controlled adaptation, not yet approved.
- **FaceXFormer and similar research models**: broader facial analysis but include prohibited sensitive outputs and heavier dependencies. Decision: reject default integration unless outputs can be technically constrained, model/data licences verified and runtime burden justified.
- **FaceAttribute-FAN**: Apache-2.0 code but old Caffe/CUDA stack and many prohibited attributes. Decision: reject as abandoned/heavy/inappropriate.
- **Vision-LLM services**: may expose media externally and create nondeterministic/provenance/privacy risks. Decision: reject for first implementation; local-only processing is required.

## Testing, security and release candidates

- Python: pytest, Hypothesis, Ruff, mypy/pyright, bandit, pip-audit, CycloneDX Python.
- JavaScript/TypeScript: Vitest/Jest, Testing Library, axe-core, Playwright, ESLint, TypeScript, npm/pnpm audit, CycloneDX npm.
- Repository: GitHub CodeQL, dependency review, secret scanning, action pinning, SHA-256 tooling.

Decision: exact tools will be selected only after the current implementation language split is finalised and each tool is pinned in the dependency register.

## Build-versus-adopt summary

- Official Stash GraphQL/plugin interfaces: adopt.
- Stash UI route/dashboard integration: adapt official examples.
- FFmpeg/FFprobe: adopt.
- Hashing/fingerprinting/cache: adapt a licence-compatible proven implementation after comparative tests.
- Transaction journal, approval queue, unified job orchestration and filesystem compensation: custom, because reviewed projects do not meet the combined Stash, recovery and one-screen requirements.
- Facial attribute policy/approval workflow: custom governance and UI; model runtime to be adopted only after licence/security/accuracy audit.

## Rejected patterns

- Direct Stash database writes.
- Undocumented DOM patching and MutationObserver navigation injection.
- Permanent deletion without recoverable quarantine.
- External image-analysis services.
- Unpinned model downloads or runtime installation scripts.
- Models that inherently expose protected/sensitive classifications without a technically enforced allowlist.