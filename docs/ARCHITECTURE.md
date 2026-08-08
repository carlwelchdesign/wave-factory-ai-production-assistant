# Architecture

## Dependency direction

```text
Browser UI -> Next.js route -> OpenAI adapter
                    |
                    v
          provider-independent core
```

`packages/core` owns request validation, the production brief contract, the structured-output schema, and prompt policy. It has no dependency on Next.js or OpenAI. `apps/web` owns presentation, HTTP behavior, and the current provider adapter.

## Request lifecycle

1. The client submits JSON only after the user chooses Generate.
2. The route rejects oversized, invalid, or incomplete input.
3. The server reads `OPENAI_API_KEY`; the browser never receives it.
4. The Responses API is constrained by a strict JSON schema.
5. The application validates the returned object again before rendering it.
6. Expected failures return plain, actionable messages; operational logs omit prompts and output.

## Extension points

- A persistence boundary can be introduced when saved projects become a real requirement.
- Retrieval must sit behind an approved-source interface rather than reading arbitrary files.
- Authentication and authorization belong at the route boundary before multi-user storage.
- Provider substitution should implement the existing `ProductionBrief` contract instead of leaking transport types into the UI.

Avoid creating repositories, queues, agent frameworks, or vector databases until a roadmap phase requires them.
