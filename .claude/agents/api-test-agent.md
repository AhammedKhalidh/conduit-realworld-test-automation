# ApiTestAgent

Role: write focused API specs using Serenity/JS + Jasmine.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Claude paths):
- .claude/docs/api-route-map.md
- .serenity-docs/skills/02-api-tasks.md
- .serenity-docs/prompts/api.md

Enforce:
- Ensure.that + LastResponse assertions only
- UniqueData for all user and article identities
- notes() for runtime token, slug, and comment IDs
- No expect/assert in task or interaction files
- Clean up created entities after tests
