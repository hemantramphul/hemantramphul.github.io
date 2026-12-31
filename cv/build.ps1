# Regenerates the PDF résumés from cv/fr.html and cv/en.html with headless Microsoft Edge.
# The PDFs land in public/resources so the website serves them at /resources/<lang>/.
# Usage (from the repo root):  powershell -ExecutionPolicy Bypass -File cv\build.ps1

$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe" }

$root = Split-Path -Parent $PSScriptRoot

foreach ($lang in "fr", "en") {
  $src = "file:///" + ((Join-Path $PSScriptRoot "$lang.html") -replace "\\", "/")
  $out = Join-Path $root "public\resources\$lang\${lang}_CV-Hemant Ramphul.pdf"
  # One profile per language: reusing a profile lets a second launch hand off to a
  # still-exiting browser and silently skip the print.
  $profileDir = Join-Path $env:TEMP "cv-pdf-browser-profile-$lang"
  $before = if (Test-Path $out) { (Get-Item $out).LastWriteTimeUtc } else { [datetime]::MinValue }

  & $edge --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 `
    "--user-data-dir=$profileDir" "--print-to-pdf=$out" $src 2>$null | Out-Null

  if ((Test-Path $out) -and (Get-Item $out).LastWriteTimeUtc -gt $before) {
    Write-Output "Wrote $out"
  } else {
    Write-Error "Did not update $out (is the PDF open in another program?)"
  }
}
