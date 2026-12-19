Add-Type -AssemblyName System.Drawing
$bank = Get-Content 'work\imt-b-candidate-bank.json' -Raw | ConvertFrom-Json
$items = @($bank.questions | Select-Object -Skip 30 -First 30)
$cellW=320; $cellH=210; $columns=3; $rows=[Math]::Ceiling($items.Count/$columns)
$sheet=[System.Drawing.Bitmap]::new($cellW*$columns,$cellH*$rows)
$g=[System.Drawing.Graphics]::FromImage($sheet); $g.Clear([System.Drawing.Color]::White)
$font=[System.Drawing.Font]::new('Arial',10); $brush=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::Black)
for($i=0;$i -lt $items.Count;$i++){
  $q=$items[$i]; $path=Join-Path (Get-Location) $q.image
  $img=[System.Drawing.Image]::FromFile($path)
  $x=($i%$columns)*$cellW; $y=[Math]::Floor($i/$columns)*$cellH
  $g.DrawString("$($i+31) $($q.id)",$font,$brush,$x+5,$y+4)
  $g.DrawImage($img,$x+5,$y+24,300,150)
  $g.DrawString($q.prompt,$font,$brush,[System.Drawing.RectangleF]::new($x+5,$y+178,310,30))
  $img.Dispose()
}
$sheet.Save('work\batch-31-60.jpg',[System.Drawing.Imaging.ImageFormat]::Jpeg)
$brush.Dispose();$font.Dispose();$g.Dispose();$sheet.Dispose()
