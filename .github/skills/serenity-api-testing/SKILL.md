# serenity-api-testing

Purpose: Use for API specs and API-focused tasks.

Load in this order:
1. .claude/docs/api-route-map.md
2. .serenity-docs/skills/02-api-tasks.md
3. .serenity-docs/prompts/api.md

Rules:
- Use @serenity-js/rest interactions and LastResponse.
- Use Ensure.that(...) assertions only.
- Cover happy, negative, and authorization cases.
- Persist runtime token/slug/commentId using notes().
- Keep tests deterministic and clean up created entities where practical.
