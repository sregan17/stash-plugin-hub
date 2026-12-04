# Facial attribute analysis and approval rules

Last updated: 4 December 2026

## Purpose

Visual analysis may propose non-protected visible appearance metadata to improve performer navigation. It supplies reviewable evidence, not identity or factual certainty.

## Allowed proposals

- Hair colour.
- Eye colour.
- Facial-hair presence/style.
- Hair length.
- Glasses.
- Visible tattoos.
- Visible piercings.
- Administrator-configured appearance tags that pass the prohibited-attribute check.

## Prohibited inference

The system must not infer, score, label, filter, or update ethnicity, race, gender identity, sexual orientation, health, disability, religion, age, or other protected/sensitive characteristics from images. A configurable tag must be rejected if it requests or implies a prohibited inference.

## Evidence requirements

- Use multiple representative images when available.
- Retain the performer ID, media/image ID, source path or Stash reference, frame timestamp when applicable, model/version, analysis time, and image-quality result.
- Reject evidence that is too small, blurred, obstructed, poorly lit, or lacks a sufficiently clear relevant region.
- Deduplicate near-identical evidence so repeated frames do not inflate confidence.
- Show evidence thumbnails or links during review.

## Proposal classes

- Likely stable metadata: eye colour. Still requires approval and sufficient clear evidence.
- Current appearance: hair colour, hair length, facial hair, and glasses. Store as current/observed data unless the user explicitly promotes it to a performer field.
- Observed features: tattoos and piercings. Include visible location and description only when sufficiently clear.

## Confidence policy

- Confidence is recorded per evidence item and as an aggregate.
- Evidence count and conflicting observations are always displayed alongside confidence.
- High confidence never bypasses human approval in the first release.
- No proposal is generated when evidence is insufficient or materially conflicting.
- Thresholds are configurable but bounded by safe minimums documented in the user manual.

## Approval workflow

1. Analyse without writing performer metadata.
2. Create a proposal containing current value, proposed value, confidence, evidence count, conflicts, source evidence, and destination field.
3. Present actions: Approve, Edit and Approve, Reject, Defer, and Exclude Evidence.
4. Require the reviewer to approve each field or an explicitly selected batch of equivalent proposals.
5. Re-read the performer immediately before mutation to detect concurrent changes.
6. Never overwrite a populated field automatically. If populated, show a conflict and require an explicit replace, append, or keep-existing decision.
7. Introspect the installed Stash schema before mutation.
8. Write only supported fields or administrator-mapped custom fields.
9. Record the before value, approved value, reviewer action, GraphQL operation, result, and rollback information in the transaction journal.
10. Re-query the performer after mutation and verify the applied value.

## Field mapping

- Eye colour -> `eye_color` when supported.
- Hair colour -> `hair_color` when approved as performer metadata.
- Tattoos -> `tattoos` when supported; otherwise an approved custom field or details entry.
- Piercings -> `piercings` when supported; otherwise an approved custom field or details entry.
- Facial hair, hair length, glasses, and additional appearance tags -> configured custom fields or tags unless the installed schema exposes a dedicated field.

## Conflict handling

- Existing value differs: keep existing by default.
- Multiple strong observations differ: mark variable appearance and require review.
- Low-quality evidence conflicts with high-quality evidence: exclude low-quality evidence only with a recorded reason.
- Schema field unavailable: retain the proposal without mutation and offer administrator mapping.
- Mutation or verification failure: retain the original value, mark failed, and place the item in the retry queue.

## Privacy and control

- Analysis remains local to the configured plugin environment unless a future release explicitly documents and obtains approval for another processing location.
- Do not expose source images or derived attributes outside the authorised Stash environment.
- Provide delete/reanalyse controls for derived evidence and proposals.
- Clearing display logs must not remove transaction evidence required for recovery.

## First-release acceptance criteria

- Prohibited attributes cannot be configured or written.
- No metadata mutation occurs without review approval.
- Existing values are never silently replaced.
- Every proposal shows evidence, confidence, count, conflicts, and destination.
- Every approved mutation is schema-checked, journalled, re-read, and verified.
- Failed or deferred proposals remain recoverable.
