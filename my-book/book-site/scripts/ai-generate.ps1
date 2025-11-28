## Example PowerShell script to generate chapter content using an AI CLI.
## Replace the `echo` command with your AI CLI command and ensure output is saved to a file.

Param(
  [string]$templateFile = "../../.specify/templates/intro.md",
  [string]$outputFile = "../docs/ai-generated-intro.md"
)

if (-not (Test-Path $templateFile)) {
  Write-Error "Template file not found: $templateFile"
  exit 1
}

$template = Get-Content $templateFile -Raw

## Example: Call Gemini (placeholder, replace with actual CLI call)
# gemini generate --prompt "$template" --output $outputFile

## Example: Call Claude (placeholder, replace with actual CLI call)
# claude generate --input "$template" > $outputFile

## Safe fallback: copy the template (no AI) so you have something to edit
Set-Content -Path $outputFile -Value $template
Write-Host "Generated doc at $outputFile (placeholder). Replace AI CLI call to generate full content."
