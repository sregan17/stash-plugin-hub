# ADR-0001: Official API-first integration

- Status: Approved by user master prompt.
- Context: plugin needs UI, metadata and jobs without destabilising Stash.
- Decision: use official plugin interfaces, GraphQL, hooks/tasks and configuration in that order; no direct database writes.
- Alternatives: direct SQLite writes; undocumented DOM/private endpoints.
- Consequences: safer compatibility but UI API version gates and adapter work are required.
- Risks: experimental UI Plugin API changes.
- Reversal: none planned; any fallback needs a new ADR and explicit approval.