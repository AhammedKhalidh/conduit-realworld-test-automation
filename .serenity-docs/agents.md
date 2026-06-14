# agents.md - Lightweight Index

This file is intentionally short for low-token startup.

## Agent details

- agents/roles-and-handoffs.md

## Recommended use

- Pick one primary agent mode per task.
- Use handoff blocks for multi-agent workflows.
- Keep role docs loaded on demand only.
- Keep spec outputs implementation-light: move helper interfaces/functions and low-level setup details out of `*.spec.ts` into support helpers or setup tasks.
- Ensure `beforeEach`/`afterEach` blocks use high-level scenario setup language.
- For API specs, route behavior through `src/screenplay/tasks/api/**` and assert through `src/screenplay/questions/api/**`; avoid raw REST transport calls in specs.
