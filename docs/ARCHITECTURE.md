# V6 architecture and data-flow plan

Status: proposed; implementation not started.

## Components

1. **Dashboard UI**: the sole permanent route entry; opens secondary supported routes.
2. **GraphQL adapter**: typed/introspected queries and mutations, version capability map, validation, retries for transient requests only.
3. **Job service**: submits work, persists authoritative state, reports stage/progress, bounded queues, pause/stop/resume.
4. **Approval service**: immutable proposals, evidence, conflicts, decisions and override history.
5. **Worker runtime**: Python task dispatcher for filesystem, FFmpeg and vision workloads.
6. **Transaction journal**: versioned SQLite records for intentions, checkpoints, mutations, compensation and verification.
7. **Cache**: versioned fingerprints and analysis results keyed by stable file identity and algorithm/model version.
8. **Log service**: structured JSONL plus human-readable UI/TXT export; sensitive-data redaction and rotation.
9. **Compatibility/preflight service**: Stash schema, paths, permissions, mounts, tools, GPU, free space and environment capture.
10. **Recovery service**: resumes or compensates incomplete transactions and maintains quarantine.

## Supported call path

Dashboard action -> validate UI input -> GraphQL capability/preflight -> create job and immutable plan -> preview/approval -> worker queue -> checkpointed filesystem/external processing -> supported GraphQL mutation/rescan -> post-operation verification -> terminal status/history/log/evidence.

## Persistent data

- `state.db`: schema-versioned jobs, approvals, provenance, matches, journals and cache metadata.
- `logs/*.jsonl`: rotated structured logs.
- `quarantine/<operation-id>/`: recoverable file removals where same-filesystem atomic moves are possible.
- `evidence/`: release-time repository evidence only, never runtime secrets or user media.

All persistent writes use atomic replacement or SQLite transactions, corruption detection and pre-migration backup.

## Trust boundaries

- Browser/UI input is untrusted.
- GraphQL responses and scraper/external HTTP responses are untrusted.
- Media filenames, metadata, symlinks and filesystem state are untrusted.
- Worker subprocess output is untrusted and bounded.
- Secrets remain in Stash/server configuration and are never copied to browser storage or logs.

## Cancellation and recovery

Cancellation sets durable `stop_requested`, stops scheduling, and workers check at safe boundaries. Active mutations either finish and verify or execute recorded compensation. Raw Stash process termination is treated as interruption; the next start reconciles journals before accepting new mutations.

## Upgrade and migration

Schema version is stored in the database. Ordered idempotent migrations run after backup, inside a transaction where possible, and verify invariants. Failure restores the prior database or preserves a resumable migration marker. No downgrade is claimed unless its reverse migration is tested.

## Key risks

- Stash UI Plugin API is experimental: isolate route/component registration.
- Filesystem and GraphQL cannot share a distributed transaction: use intention journals, staged files and compensation.
- NAS/network storage may not provide local atomicity: detect mount/filesystem behaviour and block unsupported destructive actions.
- Vision outputs are probabilistic: proposals only, allowlisted attributes, evidence and mandatory approval.