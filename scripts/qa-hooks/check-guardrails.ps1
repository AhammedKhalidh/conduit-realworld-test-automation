param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
)

Set-Location $RepoRoot

$errors = @()

function Add-Error([string]$message) {
  $script:errors += $message
}

function Has-Ripgrep {
  return [bool](Get-Command rg -ErrorAction SilentlyContinue)
}

function Search-Pattern([string]$pattern, [string]$glob) {
  if (Has-Ripgrep) {
    & rg --no-heading --line-number --glob $glob $pattern 2>$null
  }
  else {
    Get-ChildItem -Recurse -File | Where-Object { $_.FullName -like $glob } | ForEach-Object {
      Select-String -Path $_.FullName -Pattern $pattern -SimpleMatch -CaseSensitive
    }
  }
}

$screenplayGlobs = @(
  "**/src/screenplay/**/*.ts",
  "serenity-tests/src/screenplay/**/*.ts"
)

foreach ($glob in $screenplayGlobs) {
  $matches = Search-Pattern "expect(" $glob
  if ($matches) {
    Add-Error "Found raw expect() in screenplay files ($glob)."
    $matches | ForEach-Object { Write-Host "  $_" }
  }
}

$authGlobs = @(
  "**/src/**/*.ts",
  "**/src/**/*.js"
)

foreach ($glob in $authGlobs) {
  $matches = Search-Pattern "Authorization: Bearer" $glob
  if ($matches) {
    Add-Error "Found Bearer auth header literal in source files ($glob)."
    $matches | ForEach-Object { Write-Host "  $_" }
  }
}

if ($errors.Count -gt 0) {
  Write-Host "Guardrail check failed:" -ForegroundColor Red
  $errors | ForEach-Object { Write-Host "- $_" -ForegroundColor Red }
  exit 1
}

Write-Host "Guardrail checks passed." -ForegroundColor Green
exit 0
