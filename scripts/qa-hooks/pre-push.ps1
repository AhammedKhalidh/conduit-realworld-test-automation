param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
)

Set-Location $RepoRoot

Write-Host "Running pre-push QA hooks..." -ForegroundColor Cyan

& powershell -ExecutionPolicy Bypass -File "scripts/qa-hooks/pre-commit.ps1"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

if (Test-Path "serenity-tests") {
  Push-Location "serenity-tests"
  try {
    if (Test-Path "package.json") {
      & npm run -s test --if-present
      if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

      & npx tsc --noEmit
      if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    }
  }
  finally {
    Pop-Location
  }
}
else {
  Write-Host "No serenity-tests folder found, skipping Serenity test execution." -ForegroundColor Yellow
}

Write-Host "Pre-push QA hooks passed." -ForegroundColor Green
exit 0
