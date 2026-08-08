# Wave Factory AI Production Assistant

A review-first workspace that turns a production decision into a structured working brief. The initial scaffold keeps the AI at the recommendation layer: it can organize priorities, propose reversible next moves, surface risks, and ask questions, but it cannot publish, upload, or act on a session.

## What is included

- `apps/web` — Next.js App Router interface and server-only brief-generation endpoint
- `packages/core` — provider-independent request validation, output contract, schema, and prompt policy
- `docs` — product, architecture, privacy, and evaluation decisions
- `corpus` — metadata-only examples and strict instructions for approved source material
- `scripts` — repository audit tooling that blocks likely secrets and private media
- `.github/workflows` — repeatable lint, type, test, build, and audit checks

## Local setup

Requirements: Node.js 20.20 or newer and npm 10.8 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `OPENAI_API_KEY` in `.env.local`. The default model is configured by `OPENAI_MODEL`. Environment files are ignored and must never be committed.

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run audit
npm run check
```

## Product boundary

This repository does not contain raw Wave Factory transcripts, private corpus material, unreleased audio, stems, credentials, or copyrighted reference libraries. The application accepts concise notes that the user owns or has permission to use. Generated output is always marked as a draft requiring human review.

See [docs/PRODUCT.md](docs/PRODUCT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/DATA-GOVERNANCE.md](docs/DATA-GOVERNANCE.md) before extending ingestion or automation.
