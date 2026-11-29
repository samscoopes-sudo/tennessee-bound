# Tennessee Bound - asset fetcher for WINDOWS (PowerShell, no installs needed).
# Pulls public-domain / CC-BY images from Wikimedia Commons + Library of Congress into .\footage\
# HOW TO RUN:  open the folder, right-click this file -> "Run with PowerShell"
#   or in a PowerShell window:   powershell -ExecutionPolicy Bypass -File fetch_assets.ps1
#   preview only (no download):  powershell -ExecutionPolicy Bypass -File fetch_assets.ps1 -List

param([switch]$List)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ProgressPreference = 'SilentlyContinue'   # big speedup for many downloads
$UA   = "TennesseeBound-fetch/1.0 (personal video project)"
$ROOT = Join-Path (Get-Location) "footage"
$OKLIC = @("public domain","cc0","cc-by","cc by","attribution","no known copyright")
$Credits = New-Object System.Collections.ArrayList
New-Item -ItemType Directory -Force -Path $ROOT | Out-Null

function Save-File($url, $relpath, $meta) {
  $out = Join-Path $ROOT $relpath
  New-Item -ItemType Directory -Force -Path (Split-Path $out) | Out-Null
  if (Test-Path $out) { Write-Host "  skip (exists) $relpath"; return }
  if ($List) { Write-Host "  WOULD GET $relpath"; return }
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -UserAgent $UA -TimeoutSec 60
    Write-Host "  saved $relpath"
    if ($meta) { [void]$Credits.Add($meta) }
    Start-Sleep -Milliseconds 300
  } catch { Write-Host "  FAIL $relpath : $($_.Exception.Message)" }
}

function Save-Commons-Exact($filename, $relpath) {
  $u = "https://commons.wikimedia.org/wiki/Special:FilePath/" + [uri]::EscapeDataString($filename)
  Save-File $u $relpath @{file=$relpath; title=$filename; license="see file page"; source=$u}
}

function Get-Commons-Category($cat, $slot, $limit) {
  Write-Host "`n== Commons: $cat -> footage\$slot\ (up to $limit) =="
  $api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=categorymembers" +
         "&gcmtitle=Category:" + [uri]::EscapeDataString($cat) + "&gcmtype=file&gcmlimit=" + ($limit*2) +
         "&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600"
  try { $d = Invoke-RestMethod -Uri $api -UserAgent $UA -TimeoutSec 60 }
  catch { Write-Host "  API FAIL: $($_.Exception.Message)"; return }
  if (-not $d.query.pages) { Write-Host "  (no files)"; return }
  $n = 0
  foreach ($p in $d.query.pages.PSObject.Properties.Value) {
    if ($n -ge $limit) { break }
    $ii = $p.imageinfo[0]; if (-not $ii) { continue }
    $title = ($p.title -replace "^File:","")
    $lic = ""; if ($ii.extmetadata.LicenseShortName) { $lic = ("$($ii.extmetadata.LicenseShortName.value)").ToLower() }
    if ($lic -and -not ($OKLIC | Where-Object { $lic -like "*$_*" })) { Write-Host "  skip (lic=$lic) $title"; continue }
    $url = $ii.thumburl; if (-not $url) { $url = $ii.url }
    if (-not $url) { continue }
    $safe = ($title -replace '[^A-Za-z0-9\.\-]','_'); if ($safe.Length -gt 60) { $safe = $safe.Substring(0,60) }
    $fn = "{0}_{1:d2}_{2}" -f $slot,$n,$safe
    if ($fn -notmatch '\.(jpg|jpeg|png)$') { $fn += ".jpg" }
    $author = ""; if ($ii.extmetadata.Artist) { $author = $ii.extmetadata.Artist.value }
    Save-File $url "$slot\$fn" @{file="$slot\$fn"; title=$title; license=$lic; source=$ii.descriptionurl}
    $n++
  }
  Write-Host "  got $n"
}

function Get-LoC($urlbase, $slot, $limit) {
  Write-Host "`n== LoC: $slot (up to $limit) =="
  $url = $urlbase + ($(if ($urlbase -match '\?') {'&'} else {'?'})) + "fo=json&c=" + ($limit*2)
  try { $d = Invoke-RestMethod -Uri $url -UserAgent $UA -TimeoutSec 60 }
  catch { Write-Host "  API FAIL: $($_.Exception.Message)"; return }
  $n = 0
  foreach ($r in $d.results) {
    if ($n -ge $limit) { break }
    $img = $null
    if ($r.image_url) { $img = @($r.image_url)[-1] }
    if (-not $img) { continue }
    if ($img -like "//*") { $img = "https:" + $img }
    Save-File $img "$slot\$('{0}_{1:d2}.jpg' -f $slot,$n)" @{file="$slot\$slot`_$n.jpg"; title=$r.title; license="Public Domain (LoC)"; source=$r.id}
    $n++
  }
  Write-Host "  got $n"
}

# ---------------- MAPS (public domain, exact) ----------------
Write-Host "`n== MAPS (county-highlight series) =="
Save-Commons-Exact "Blank map subdivisions Tennessee.svg" "maps\MAP-base.svg"
foreach ($c in @("Washington","Greene","Knox","Sevier","Blount","Hamblen","Hawkins","Cocke","Jefferson","Carter","Unicoi","Sullivan","Loudon","Monroe","Anderson","Johnson")) {
  Save-Commons-Exact "Map of Tennessee highlighting $c County.svg" "maps\MAP-hi-$c.svg"
}
# ---------------- EXACT photos ----------------
Save-Commons-Exact "Tennessee State Capitol - Nashville Tn (46595212294).jpg" "gov_capitol\capitol_01.jpg"
Save-Commons-Exact '"A group of several hundred workers at Norris Dam construction camp site during noon hour." - NARA - 532734.jpg' "archival_tva\norris_workers_532734.jpg"

# ---------------- Towns ----------------
Get-Commons-Category "Jonesborough, Tennessee" "town_jonesborough" 20
Get-Commons-Category "Greeneville, Tennessee" "town_greeneville" 16
Get-Commons-Category "Rogersville, Tennessee" "town_rogersville" 10
Get-Commons-Category "Elizabethton, Tennessee" "town_elizabethton" 10
Get-Commons-Category "Dandridge, Tennessee" "town_dandridge" 8
Get-Commons-Category "Sevierville, Tennessee" "town_sevierville" 8
Get-Commons-Category "Kingsport, Tennessee" "town_kingsport" 10
Get-Commons-Category "Johnson City, Tennessee" "town_johnsoncity" 10
Get-Commons-Category "Bristol, Tennessee" "town_bristol" 8
# ---------------- Landscapes ----------------
Get-Commons-Category "Great Smoky Mountains National Park" "landscapes" 40
Get-Commons-Category "Cades Cove" "landscapes_cadescove" 14
Get-Commons-Category "Blue Ridge Mountains" "landscapes_blueridge" 14
Get-Commons-Category "Autumn in Tennessee" "landscapes_autumn" 10
# ---------------- Government / courthouses ----------------
Get-Commons-Category "Tennessee State Capitol" "gov_capitol" 8
Get-Commons-Category "Courthouses in Tennessee" "courthouses" 24
# ---------------- Healthcare ----------------
Get-Commons-Category "Hospitals in Tennessee" "healthcare" 16
# ---------------- Archival ----------------
Get-Commons-Category "Lewis Hine's photographs for the Tennessee Valley Authority" "archival_tva" 25
Get-Commons-Category "Newspapers of Tennessee" "articles_commons" 20
Get-LoC "https://www.loc.gov/collections/fsa-owi-black-and-white-negatives/?q=Tennessee" "archival_fsa_tn" 50
Get-LoC "https://www.loc.gov/photos/?q=Tennessee+mountains+farm+town" "loc_tn_broll" 40
Get-LoC "https://www.loc.gov/search/?q=Tennessee+newspaper&fa=original-format:newspaper" "articles_loc" 30

# ---------------- credits ----------------
if (-not $List -and $Credits.Count -gt 0) {
  $Credits | ForEach-Object { [pscustomobject]$_ } | Export-Csv -Path (Join-Path $ROOT "CREDITS.csv") -NoTypeInformation -Encoding UTF8
}
Write-Host "`nDONE. Files are in: $ROOT"
Write-Host "Newspaper article clippings to hand-pick (public domain):"
Write-Host "  https://chroniclingamerica.loc.gov/search/pages/results/?state=Tennessee&andtext="
