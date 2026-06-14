# Quickstart for Claude Code

## 1) Install local hooks

```powershell
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/install-git-hooks.ps1
```

## 2) Run fast quality checks

```powershell
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/pre-commit.ps1
```

## 3) Run broader checks before push

```powershell
powershell -ExecutionPolicy Bypass -File scripts/qa-hooks/pre-push.ps1
```

## 4) Prompt strategy (low token)

Use short prompts and load only the matching prompt pack.

- API auth or CRUD specs: prompts/api.md
- Web E2E flows: prompts/web.md
- Conversion from Playwright raw scripts: prompts/conversion.md
- Report generation and validation: prompts/reporting.md

## 5) Suggested execution order

1. Create or refine tasks in screenplay layer
2. Implement focused API specs for core CRUD + auth
3. Implement 3-4 critical E2E flows
4. Add boundary tests
5. Generate Serenity BDD report

## 6) Recommended commands in serenity-tests project

```bash
npx tsc --noEmit
npx jasmine --config=jasmine.json
npx serenity-bdd run
```
