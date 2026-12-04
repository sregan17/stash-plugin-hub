# ADR-0004: Local allowlisted visual analysis

- Status: Proposed pending model audit.
- Context: visible appearance proposals are requested, while protected/sensitive inference is prohibited.
- Decision: local-only model behind a strict output allowlist; evidence-backed proposals; mandatory human approval; no automatic overwrite.
- Alternatives: external vision service; broad face-attribute model; no feature.
- Consequences: privacy and control improve; runtime/model selection is constrained.
- Risks: probabilistic errors, model/data licence and bias.
- Reversal: disable/remove model adapter without affecting performer or journal schemas.