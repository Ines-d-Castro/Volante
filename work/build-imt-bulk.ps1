Add-Type -AssemblyName System.Drawing
$candidatePath = Join-Path (Get-Location) 'work\imt-b-candidate-bank.json'
$candidateBank = Get-Content -LiteralPath $candidatePath -Raw | ConvertFrom-Json
$renderRoot = Join-Path (Get-Location) 'work\imt-page-renders'
$imageRoot = Join-Path (Get-Location) 'assets\imt-bank'
New-Item -ItemType Directory -Force -Path $renderRoot | Out-Null
New-Item -ItemType Directory -Force -Path $imageRoot | Out-Null
$groups = $candidateBank.questions | ForEach-Object { [int]$_.questionSource.group } | Sort-Object -Unique
$pageFiles = Get-ChildItem -LiteralPath $renderRoot -Filter '*.jpg' -File
$pageMap = @{}
foreach ($pageFile in $pageFiles) {
  if ($pageFile.BaseName -match '^grupo-(\d+)-(\d+)$') {
    $pageMap["$($Matches[1])/$([int]$Matches[2])"] = $pageFile.FullName
  }
}
$scale = 120.0 / 72.0
$written = 0
$pageGroups = $candidateBank.questions | Group-Object { "$([int]$_.questionSource.group)/$([int]$_.questionSource.page)" }
foreach ($pageGroup in $pageGroups) {
  $items = @($pageGroup.Group)
  $first = $items[0]
  $key = "$([int]$first.questionSource.group)/$([int]$first.questionSource.page)"
  $pagePath = $pageMap[$key]
  if (-not $pagePath) { throw "Não encontrei a página para $key." }
  $page = [System.Drawing.Bitmap]::new($pagePath)
  foreach ($question in $items) {
    $x = [int][Math]::Round($question.imageRegionPt.x * $scale)
    $y = [int][Math]::Round($question.imageRegionPt.yTop * $scale)
    $w = [int][Math]::Round($question.imageRegionPt.width * $scale)
    $h = [int][Math]::Round($question.imageRegionPt.height * $scale)
    if ($x + $w -gt $page.Width) { $w = $page.Width - $x }
    if ($y + $h -gt $page.Height) { $h = $page.Height - $y }
    $crop = $page.Clone([System.Drawing.Rectangle]::new($x,$y,$w,$h), [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $outName = "$($question.id).jpg"
    $outPath = Join-Path $imageRoot $outName
    $crop.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $crop.Dispose()
    $question.image = "assets/imt-bank/$outName"
    $written++
    if ($written % 500 -eq 0) { Write-Output "Recortadas $written / $($candidateBank.questions.Count) imagens." }
  }
  $page.Dispose()
}$candidateBank | ConvertTo-Json -Depth 10 -Compress | Set-Content -LiteralPath $candidatePath -Encoding utf8
Write-Output "Recortadas $written imagens oficiais do IMT."


