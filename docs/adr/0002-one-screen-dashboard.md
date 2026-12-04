# ADR-0002: One permanent control screen

- Status: Approved.
- Context: current plugin creates three visible app sections.
- Decision: register one permanent dashboard entry and supported secondary routes.
- Alternatives: multiple navigation buttons; floating controls; task-only UI.
- Consequences: unified navigation and shared services; existing features must be migrated without loss.
- Risks: route regression.
- Reversal: manifest rollback during development only.