# Serenity Docs

This folder is optimized for low-token consumption in Claude Code.

## Rule

Do not load every document by default.
Start with index files, then load only the section needed.

## Index Files

- claude.md: legacy pointer to top-level CLAUDE.md and .claude docs/rules
- agents.md: role index and handoff contract
- skills.md: high-level index for reusable Serenity/JS skills
- prompts.md: prompt catalog index by scenario
- quickstart.md: commands and prompt usage flow

## Split Folders

- skills/: detailed skill shards
- prompts/: detailed prompt packs

## Recommended Load Sequence

1. Read CLAUDE.md
2. Read only one relevant file from .claude/docs
3. Read one file from .serenity-docs/skills or .serenity-docs/prompts as needed
