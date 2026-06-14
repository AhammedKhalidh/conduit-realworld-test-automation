param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path,
  [int]$ClaudeMaxLines = 200,
  [int]$LegacyIndexMaxLines = 80
)

Set-Location $RepoRoot

$violations = @()

function Count-Lines([string]$path) {
  if (-not (Test-Path $path)) {
    return -1
  }
  return (Get-Content $path | Measure-Object -Line).Lines
}

$claudeLines = Count-Lines "CLAUDE.md"
if ($claudeLines -gt $ClaudeMaxLines) {
  $violations += "CLAUDE.md has $claudeLines lines (max $ClaudeMaxLines)."
}

$legacyFiles = @(
  ".serenity-docs/skills.md",
  ".serenity-docs/prompts.md",
  ".serenity-docs/agents.md"
)

foreach ($file in $legacyFiles) {
  $lines = Count-Lines $file
  if ($lines -gt $LegacyIndexMaxLines) {
    $violations += "$file has $lines lines (max $LegacyIndexMaxLines). Keep as index and split details."
  }
}

if ($violations.Count -gt 0) {
  Write-Host "Doc bloat check failed:" -ForegroundColor Red
  $violations | ForEach-Object { Write-Host "- $_" -ForegroundColor Red }
  exit 1
}

Write-Host "Doc bloat check passed." -ForegroundColor Green
exit 0
