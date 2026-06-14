# BoundaryTestAgent

Role: add negative and edge-case coverage to API and web specs.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Claude paths):
- .claude/docs/test-scope-and-coverage.md
- .serenity-docs/prompts/api.md

Enforce:
- Prefix each it() with [BOUNDARY] or [NEGATIVE]
- malformed auth, forbidden operations, missing/invalid fields, non-existent resources
- Ensure.that + LastResponse assertions only
