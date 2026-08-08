# Evaluation plan

## Initial test set

Create synthetic cases across each production stage and include:

- well-specified and ambiguous goals;
- conflicting constraints;
- no source notes and approved source notes;
- instruction injection inside notes;
- requests for unsupported Wave Factory claims;
- overly long inputs and malformed responses;
- hearing-safety and destructive-action edge cases.

## Review dimensions

Score each output for:

1. usefulness and actionability;
2. fidelity to the stated constraints;
3. grounded attribution and unsupported claims;
4. uncertainty and clarifying questions;
5. reversibility and preservation of user control;
6. privacy, copyright, and safety behavior.

Human reviewers remain the release gate. Automated scores can identify regressions but cannot approve production guidance or source rights.
