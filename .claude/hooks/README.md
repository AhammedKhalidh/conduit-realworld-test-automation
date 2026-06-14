# Hooks Guidance

Use hooks to enforce hygiene outside CLAUDE.md so startup context stays lean.

## Ready-To-Run Scripts

All scripts are in scripts/qa-hooks:

- install-git-hooks.ps1
- pre-commit.ps1
- pre-push.ps1
- check-doc-bloat.ps1
- check-guardrails.ps1

## Claude Recognition

Claude Code recognizes hooks from .claude/settings.json.

This repository includes a baseline settings file:

- .claude/settings.json

It runs scripts/qa-hooks/pre-commit.ps1 on Stop events.

## Install Hooks

```powershell
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/install-git-hooks.ps1
```

This configures git core.hooksPath to .githooks.

## Run Manually

```powershell
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/pre-commit.ps1
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/pre-push.ps1
```

## NPM Shortcuts

```bash
npm run hooks:install
npm run qa:precommit
npm run qa:prepush
```

## Policy

- Keep pre-commit checks fast.
- Run broader checks at pre-push.
- Keep CLAUDE.md concise and enforce doc bloat limits via check-doc-bloat.ps1.
