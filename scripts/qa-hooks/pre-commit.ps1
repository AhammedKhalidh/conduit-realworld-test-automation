param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
)

Set-Location $RepoRoot

Write-Host "Running pre-commit QA hooks..." -ForegroundColor Cyan

& powershell -ExecutionPolicy Bypass -File "scripts/qa-hooks/check-doc-bloat.ps1"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

& powershell -ExecutionPolicy Bypass -File "scripts/qa-hooks/check-guardrails.ps1"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Pre-commit QA hooks passed." -ForegroundColor Green
exit 0
