# ADR-0003: Journalled filesystem mutations

- Status: Proposed pending environment validation.
- Context: filesystem moves and GraphQL updates cannot share one transaction.
- Decision: immutable intention record, staged/atomic move where supported, checkpoints, GraphQL update, verification and compensating rollback/quarantine.
- Alternatives: best-effort sequential operations; direct database edits.
- Consequences: more state and tests, materially better recovery.
- Risks: network filesystems may not provide atomic rename.
- Reversal: disable destructive tools; journals remain exportable.