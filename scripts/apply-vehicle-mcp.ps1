$ErrorActionPreference = 'Stop'
$stageRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../.mcp-port-vehicle'))
$manifest = Get-Content -LiteralPath (Join-Path $stageRoot 'transfer-manifest.json') -Raw | ConvertFrom-Json
$expectedRoot = 'C:\Users\LINKS\Desktop\vehiclebatteries\vehiclebatteriesreplacementautoacrepairs'
$targetRoot = [System.IO.Path]::GetFullPath($manifest.target)
if ($targetRoot -ne $expectedRoot) { throw 'Unexpected destination.' }
foreach ($entry in $manifest.files) {
  $destination = [System.IO.Path]::GetFullPath((Join-Path $targetRoot $entry.file))
  $prepared = [System.IO.Path]::GetFullPath((Join-Path $stageRoot $entry.file))
  if (-not $destination.StartsWith($targetRoot + '\', [StringComparison]::OrdinalIgnoreCase) -or -not $prepared.StartsWith($stageRoot + '\', [StringComparison]::OrdinalIgnoreCase)) { throw 'Path outside transfer roots.' }
  $currentHash = if (Test-Path -LiteralPath $destination) { (Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash.ToLowerInvariant() } else { $null }
  if ($currentHash -ne $entry.originalHash) { throw ('Target changed during preparation: ' + $entry.file) }
  if ((Get-FileHash -LiteralPath $prepared -Algorithm SHA256).Hash.ToLowerInvariant() -ne $entry.stagedHash) { throw ('Prepared file changed: ' + $entry.file) }
}
foreach ($entry in $manifest.files) {
  $destination = Join-Path $targetRoot $entry.file
  New-Item -ItemType Directory -Path ([System.IO.Path]::GetDirectoryName($destination)) -Force | Out-Null
  Copy-Item -LiteralPath (Join-Path $stageRoot $entry.file) -Destination $destination -Force
}
Write-Output ('Applied ' + $manifest.files.Count + ' MCP integration files to ' + $targetRoot)
Push-Location -LiteralPath $targetRoot
try {
  & npm.cmd install --legacy-peer-deps --no-audit --no-fund
  if ($LASTEXITCODE -ne 0) { throw ('Dependency installation failed: ' + $LASTEXITCODE) }
} finally { Pop-Location }
