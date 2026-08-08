# Security policy

## Reporting

Do not open a public issue containing a vulnerability, credential, private recording, transcript, or customer information. Contact the repository owner privately through the security contact configured on the GitHub account.

## Credential handling

- Store local credentials only in ignored environment files such as `.env.local`.
- Never expose `OPENAI_API_KEY` through a `NEXT_PUBLIC_` variable.
- Rotate a credential immediately if it appears in a commit, log, screenshot, or chat.
- CI and production credentials must use the hosting provider’s encrypted secret store.

## Sensitive content

Raw transcripts, recordings, stems, private corpus material, and unreleased audio are outside this repository’s approved data boundary. The `.gitignore` and repository audit are defense-in-depth controls, not a substitute for human review.

## Application boundary

The API validates request size and shape, keeps credentials server-side, returns sanitized errors, and logs only operational metadata. Before public deployment, add authentication, rate limiting, abuse monitoring, a retention policy, and a formal threat review.

## Supported versions

The `main` branch is the only supported version during the scaffold phase.
