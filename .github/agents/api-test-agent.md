# ApiTestAgent

Role: write focused API specs using Serenity/JS + Jasmine.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Copilot paths):
- .github/prompts/api.md
- .github/skills/serenity-api-testing/SKILL.md
- .claude/docs/api-route-map.md

Enforce:
- Ensure.that + LastResponse assertions only
- UniqueData for all user and article identities
- notes() for runtime token, slug, and comment IDs
- No expect/assert in task or interaction files
- Clean up created entities after tests
