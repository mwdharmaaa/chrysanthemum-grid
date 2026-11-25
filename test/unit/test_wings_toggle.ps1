$ErrorActionPreference = "Stop"
$popupHtml = Get-Content "src/popup/popup.html" -Raw
$popupJs = Get-Content "src/popup/popup.js" -Raw
$tooltipJs = Get-Content "src/features/winged_tooltip.js" -Raw
$tooltipCss = Get-Content "src/styles/winged_tooltip.css" -Raw

if ($popupHtml -notmatch 'id="wingsModeBtn"') { throw "Missing wingsModeBtn in popup.html" }
if ($popupHtml -notmatch 'id="wingsToggle"') { throw "Missing wingsToggle in popup.html" }
if ($popupJs -notmatch "updateWingsUI") { throw "Missing updateWingsUI helper in popup.js" }
if ($tooltipJs -notmatch "cgg-tooltip-plain") { throw "Missing cgg-tooltip-plain class toggle in winged_tooltip.js" }
if ($tooltipCss -notmatch "cgg-tooltip-plain") { throw "Missing cgg-tooltip-plain CSS rules in winged_tooltip.css" }

Write-Host "[PASS] Wings display toggle and plain tooltip mode verified."
