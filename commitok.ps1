# Usage: .\commitok.ps1 30
param([int]$Db = 20)

$utf8 = New-Object System.Text.UTF8Encoding($false)
$fajl = Join-Path (Get-Location) "naplo.md"
$uzenetFajl = Join-Path $env:TEMP "commit-uzenet.txt"

$uzenetek = @(
  "Jegyzet hozz\u00e1ad\u00e1sa",
  "Dokument\u00e1ci\u00f3 friss\u00edt\u00e9se",
  "El\u00edr\u00e1s jav\u00edt\u00e1sa",
  "Kisebb m\u00f3dos\u00edt\u00e1sok",
  "Napl\u00f3bejegyz\u00e9s hozz\u00e1ad\u00e1sa",
  "Tiszt\u00edt\u00e1s \u00e9s rendrak\u00e1s",
  "Magyar\u00e1zat kieg\u00e9sz\u00edt\u00e9se",
  "Sz\u00f6veg pontos\u00edt\u00e1sa",
  "\u00daj \u00f6tlet felvezet\u00e9se",
  "Teend\u0151k friss\u00edt\u00e9se",
  "Form\u00e1z\u00e1s jav\u00edt\u00e1sa",
  "Megjegyz\u00e9s b\u0151v\u00edt\u00e9se",
  "Apr\u00f3bb finom\u00edt\u00e1sok",
  "\u00c1llapot r\u00f6gz\u00edt\u00e9se",
  "Le\u00edr\u00e1s \u00e1tdolgoz\u00e1sa",
  "Lista rendez\u00e9se",
  "P\u00e9lda hozz\u00e1ad\u00e1sa",
  "Tartalom friss\u00edt\u00e9se",
  "K\u00f6vetkez\u0151 l\u00e9p\u00e9sek felv\u00e1zol\u00e1sa",
  "Munka folytat\u00e1sa"
) | ForEach-Object { [regex]::Unescape($_) }

git rev-parse --is-inside-work-tree *> $null
if ($LASTEXITCODE -ne 0) { Write-Host "Hiba: ez nem git repo."; exit 1 }

if (-not (Test-Path $fajl)) { [IO.File]::WriteAllText($fajl, ([regex]::Unescape("# Napl\u00f3") + "`n"), $utf8) }

for ($i = 1; $i -le $Db; $i++) {
  $uzenet = Get-Random -InputObject $uzenetek
  $sor = "- $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') | $uzenet (#$i)`n"
  [IO.File]::AppendAllText($fajl, $sor, $utf8)
  git add naplo.md
  [IO.File]::WriteAllText($uzenetFajl, $uzenet, $utf8)
  git commit -q -F $uzenetFajl
}

Write-Host "Kesz: $Db commit elkeszult. Toltsd fel: git push"
