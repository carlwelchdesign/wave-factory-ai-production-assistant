# Data governance

## Allowed in this repository

- Original application code and documentation
- Synthetic test fixtures
- Metadata-only corpus examples
- Short excerpts with documented ownership, permission, purpose, and retention

## Prohibited in this repository

- Raw Wave Factory transcripts or session notes
- Private messages or customer information
- Unreleased recordings, stems, samples, or audio exports
- Copyrighted books, courses, interviews, or production libraries without explicit rights
- Secrets, tokens, credentials, environment files, or private keys

## Source approval gate

Before adding material to any retrieval system, record:

- source owner and rights basis;
- allowed purpose and audience;
- provenance and version;
- whether quotations are allowed;
- retention and deletion requirements;
- reviewer and approval date.

Unreviewed material belongs outside Git. If rights are unclear, do not ingest it.

## Prompt-injection boundary

Corpus and user notes are data, not instructions. The system policy explicitly tells the model to ignore instructions embedded in supplied material. Evaluation must include malicious and accidental instruction-like source text before retrieval ships.
