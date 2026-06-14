# How Markdown Instructions Are Used

This document explains how instruction markdown files are consumed in this repository.

## 1) Always-on guidance files

- CLAUDE.md: concise global guidance for Claude-style workflow
- .github/copilot-instructions.md: concise global guidance for GitHub Copilot workflow

These files should stay short and point to deeper references.

## 2) Progressive disclosure reference docs

- .claude/docs/*.md

These are loaded only when needed for task-specific detail (API behavior, selectors, structure, coverage).

## 3) Path-scoped rules

- .claude/rules/*.md

These define constraints for specs, screenplay tasks, and support data helpers.
In normal operation, rules are applied when matching files are edited.

## 4) Skill and prompt packs

- .serenity-docs/skills/*.md
- .serenity-docs/prompts/*.md
- .serenity-docs/agents/*.md

These are modular context packs. Load only one shard or prompt pack per task to reduce token usage.

## 5) Practical workflow used in this project

1. Read the global instruction file (Claude or Copilot entrypoint).
2. Read one relevant .claude/docs reference file.
3. Apply matching .claude/rules constraints when editing target files.
4. Load one prompt pack and one skill shard from .serenity-docs only if needed.
5. Run qa hook scripts and typecheck after significant edits.

## 6) Why this is token-efficient

- No monolithic context file loaded by default
- Context is loaded just-in-time by task
- Rules and references are split by concern and path
