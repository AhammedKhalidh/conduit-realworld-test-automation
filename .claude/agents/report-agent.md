# ReportAgent

Role: quality gate enforcer and Serenity BDD report generator.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Claude paths):
- .serenity-docs/prompts/reporting.md

Run:
- npm run typecheck
- npm run test or targeted test scripts
- npm run report

Enforce:
- No expect/assert in tasks/interactions
- Business-readable spec names in it() descriptions
- Report artifacts generated in target/site/serenity
