# skills.md - Lightweight Index

This file is intentionally short for low-token startup.
Load only the shard you need.

## Load order

1. skills/00-index.md
2. One specific skill file only

## Skill shards

- skills/01-abilities-and-actors.md
- skills/02-api-tasks.md
- skills/03-web-tasks.md
- skills/04-questions-and-fixtures.md
- skills/05-conversion-reporting-deps.md

## When to use

- API task generation
- Web task generation
- Playwright-to-Screenplay conversion
- Reporting and dependency references

## Output quality gates

- Keep `src/spec/**` files narrative and business-readable.
- Extract setup helpers, interfaces, and low-level mechanics from specs into `src/support/helpers/**` or setup tasks.
- In `beforeEach`, prefer high-level scenario setup helpers over inline wiring details.
- For API assertions and actions, prefer folderized domain abstractions:
	- tasks: `src/screenplay/tasks/api/{authentication,articles,comments,profiles,user}/**`
	- questions: `src/screenplay/questions/api/**`
