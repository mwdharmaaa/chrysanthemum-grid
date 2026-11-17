$ErrorActionPreference = "Stop"
$code = Get-Content "src/features/styler/typography_styler.js" -Raw
if ($code -notmatch "styleAvatar") { throw "Missing styleAvatar method" }
if ($code -notmatch "avatar-user") { throw "Missing avatar-user selector" }
if ($code -notmatch "grayscale\(100%\)") { throw "Missing monochrome grayscale filter" }
Write-Host "[PASS] AvatarStyler verified."
