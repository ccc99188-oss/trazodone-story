# 重新產生 docs/index.html
# 用法：在這個資料夾按右鍵用 PowerShell 執行，或在終端機執行 .\重新產生.ps1
Set-Location -Path $PSScriptRoot
node src\gen-curve.js | Out-File -Encoding utf8 src\curve.svg.part
Get-Content -Encoding utf8 src\part-a.html, src\curve.svg.part, src\part-b.html, src\part-c.html |
  Out-File -Encoding utf8 docs\index.html
Write-Output "docs\index.html 已重新產生"
