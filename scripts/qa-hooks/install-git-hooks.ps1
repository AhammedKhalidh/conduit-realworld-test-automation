param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
)

Set-Location $RepoRoot

if (-not (Test-Path ".githooks")) {
  New-Item -ItemType Directory -Path ".githooks" | Out-Null
}

git config core.hooksPath .githooks
if ($LASTEXITCODE -ne 0) {
  Write-Host "Failed to set git core.hooksPath." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "Installed git hooks path: .githooks" -ForegroundColor Green
Write-Host "Hooks are now active for this repository." -ForegroundColor Green
exit 0
