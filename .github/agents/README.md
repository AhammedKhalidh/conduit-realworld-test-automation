# Agent Configuration Notes

This repo uses role docs from .serenity-docs/agents.

## Source

- .serenity-docs/agents/roles-and-handoffs.md

## Usage Pattern

1. Select one primary role for the current task.
2. Use handoff blocks for multi-phase workflows.
3. Avoid loading all agent docs unless needed.

## Playwright MCP Note

Playwright MCP recorder workflows are executed in Claude Code.
Use this repo's conversion skill to transform raw Playwright scripts into Serenity/JS Screenplay artifacts.
