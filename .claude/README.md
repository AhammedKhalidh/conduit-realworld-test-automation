# Claude Discoverability Matrix

This file explains which markdown locations Claude Code discovers automatically.

## Auto-discovered by Claude

- CLAUDE.md
- .claude/rules/*.md (with frontmatter and applyTo)
- .claude/skills/*/SKILL.md
- .claude/commands/*.md
- .claude/agents/*.md
- .claude/settings.json (hooks and settings)

## Not auto-discovered by default

- .serenity-docs/**
- .github/**

These are referenced by wrappers in .claude and should be loaded on demand.
