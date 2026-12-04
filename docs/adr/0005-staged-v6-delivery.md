# ADR-0005: Staged V6 development without premature release

- Status: Approved by completion rules.
- Context: the requested scope spans safety-critical filesystem, metadata, vision and conversion workflows.
- Decision: develop on `feature/v6-unified-platform` in independently verifiable batches; do not publish V6 as complete until 100% of approved scope passes.
- Alternatives: one large unverified release; partial feature release presented as complete.
- Consequences: slower release, clearer evidence and rollback.
- Risks: long-lived branch drift.
- Reversal: rebase or split reviewed batches without changing completion criteria.