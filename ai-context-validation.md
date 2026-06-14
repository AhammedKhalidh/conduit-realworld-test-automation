# AI Context Validation Checklist

Run these checks when onboarding or after structural changes.

---

## Claude Code — verify all context loads

```bash
# 1. Confirm skills are listed
/skills

# 2. Confirm commands are available
/commands

# 3. Confirm CLAUDE.md is loaded (check chat context header)
# Should show: CLAUDE.md loaded

# 4. Run doc bloat guard
npm run qa:precommit

# 5. Run guardrail check
npm run qa:prepush

# 6. Typecheck serenity-tests
cd serenity-tests && npm run typecheck
```

Expected Claude discovery locations:
- `CLAUDE.md`
- `.claude/rules/*.md`
- `.claude/skills/*/SKILL.md`
- `.claude/commands/*.md`
- `.claude/agents/*.md`
- `.claude/settings.json`

---

## GitHub Copilot — verify all context loads

```bash
# 1. Open VS Code in this repo
# Copilot auto-loads .github/copilot-instructions.md

# 2. Confirm skills are accessible
# In Copilot Chat: @workspace list skills

# 3. Confirm prompt files are available
# In Copilot Chat: use #file:.github/prompts/api.md to attach a prompt pack
```

Expected Copilot discovery locations:
- `.github/copilot-instructions.md`
- `.github/skills/*/SKILL.md`
- `.github/prompts/*.md` (manual reference via #file)
- `.github/agents/*.md` (manual reference via #file)

---

## Quick structural audit command

```powershell
Set-Location C:\Users\ADCB\RealWordExample\conduit-realworld-example-app

Write-Host "`n=== Claude ===" -ForegroundColor Cyan
Get-ChildItem .claude -Recurse -Filter "*.md" | Select-Object -ExpandProperty FullName
Get-ChildItem .claude -Filter "*.json" | Select-Object -ExpandProperty FullName

Write-Host "`n=== Copilot ===" -ForegroundColor Cyan
Get-ChildItem .github -Recurse -Filter "*.md" | Select-Object -ExpandProperty FullName

Write-Host "`n=== Serenity Docs ===" -ForegroundColor Cyan
Get-ChildItem .serenity-docs -Recurse -Filter "*.md" | Select-Object -ExpandProperty FullName
```
