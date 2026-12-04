# Target environment and compatibility matrix

Status: discovery incomplete; compatibility is not yet claimed.

## Verified public baseline

- Current Stash stable release reviewed: **v0.32.0**, published 2 November 2026.
- Stash v0.32.0 upgraded the UI to React 18 and notes that plugins depending on React internals may require updates.
- Official performer schema reviewed from Stash develop commit `6a55142d1d477b4d1af5f3d239afd3015b5d1b4d`.

## Target values requiring live capture before release

- Installed Stash version and GraphQL introspection hash: unknown.
- Stash Docker image tag and immutable digest: unknown.
- ZimaOS version: unknown.
- Host architecture: expected x86_64 from known server hardware, not runtime-verified.
- Browser versions: unknown.
- Python/Node/package-manager versions inside the Stash container: unknown.
- Container UID/GID, umask and permissions: unknown.
- Plugin/configuration/media/temp paths and mounts: unknown.
- Network restrictions and external services: unknown.
- Expected file/performer/scene/image counts: unknown.
- Filesystem and network-storage semantics: unknown.

## Compatibility matrix

| Environment | Status | Evidence |
|---|---|---|
| Stash v0.32.0 API/schema review | Reviewed, not runtime tested | Public release and source review |
| Installed user Stash | Not tested | Live environment evidence required |
| Edge | Not tested | Browser test required |
| Chrome | Not tested | Browser test required |
| Firefox | Not tested | Browser test required |
| ZimaOS/Docker | Not tested | Container test required |
| Local Linux filesystem | Not tested | Fixture and target test required |
| Network storage | Not tested | Interruption/latency/atomicity tests required |

Release is blocked until the live environment capture is committed under `evidence/<version>/environment/` and the matrix is updated.