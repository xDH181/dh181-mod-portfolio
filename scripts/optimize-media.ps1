$ErrorActionPreference = "Stop"

$Root = (Resolve-Path "$PSScriptRoot\..").Path
$PublicMedia = Join-Path $Root "public\media"
$ImagesOut = Join-Path $PublicMedia "images"
$VideosOut = Join-Path $PublicMedia "videos"
$PostersOut = Join-Path $PublicMedia "posters"

New-Item -ItemType Directory -Path $ImagesOut, $VideosOut, $PostersOut -Force | Out-Null

# 1. Copy static images & gifs (original files remain untouched)
$Images = @("P0.png", "P1.png", "P2.png", "Malevolent.png", "G1.gif", "mouse.gif")
foreach ($img in $Images) {
    $src = Join-Path $Root "asset\$img"
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination (Join-Path $ImagesOut $img) -Force
    }
}

# 2. Encode Hero Desktop & Mobile clips (faststart, crisp CRF 25)
function Encode-Clip {
    param(
        [string]$InputPath,
        [string]$OutputVideo,
        [string]$OutputPoster,
        [string]$ScaleFilter,
        [int]$Crf = 27,
        [string]$PosterTime = "00:00:02"
    )
    if (-not (Test-Path $InputPath)) {
        Write-Warning "Missing input: $InputPath"
        return
    }
    Write-Host ">>> Encoding $(Split-Path $OutputVideo -Leaf)..." -ForegroundColor Cyan
    & ffmpeg -y -v error -i $InputPath `
        -vf $ScaleFilter `
        -c:v libx264 -preset medium -crf $Crf -pix_fmt yuv420p `
        -c:a aac -b:a 96k -movflags +faststart `
        $OutputVideo

    & ffmpeg -y -v error -ss $PosterTime -i $InputPath `
        -vframes 1 -vf $ScaleFilter -q:v 4 `
        $OutputPoster
}

Encode-Clip `
    -InputPath (Join-Path $Root "asset\Horizontal\HeroClip.mp4") `
    -OutputVideo (Join-Path $PublicMedia "hero-desktop.mp4") `
    -OutputPoster (Join-Path $PostersOut "hero-desktop.jpg") `
    -ScaleFilter "scale=1280:-2" `
    -Crf 25 `
    -PosterTime "00:00:02"

Encode-Clip `
    -InputPath (Join-Path $Root "asset\Vertical\banner.mp4") `
    -OutputVideo (Join-Path $PublicMedia "hero-mobile.mp4") `
    -OutputPoster (Join-Path $PostersOut "hero-mobile.jpg") `
    -ScaleFilter "scale=720:-2" `
    -Crf 25 `
    -PosterTime "00:00:02"

# 3. Encode all 9 gameplay mod videos to web-ready 720p MP4 + poster JPG
$VideoMap = @(
    @{ Source = "Sukuna Domain 2.mp4";      Slug = "sukuna-domain-2";      Poster = "00:00:08" },
    @{ Source = "Sukuna-Domain.mp4";        Slug = "sukuna-domain";        Poster = "00:00:05" },
    @{ Source = "into_shadow spell.mp4";    Slug = "into-shadow-spell";    Poster = "00:00:06" },
    @{ Source = "shadow_clone.mp4";         Slug = "shadow-clone";         Poster = "00:00:07" },
    @{ Source = "new gate of babylon.mp4";  Slug = "new-gate-of-babylon";  Poster = "00:00:05" },
    @{ Source = "Change Fly Animation.mp4"; Slug = "change-fly-animation"; Poster = "00:00:06" },
    @{ Source = "Test in DSA.mp4";          Slug = "test-in-dsa";          Poster = "00:00:02" },
    @{ Source = "transform1_test.mp4";      Slug = "transform-1";          Poster = "00:00:05" },
    @{ Source = "transform2_test.mp4";      Slug = "transform-2";          Poster = "00:00:05" }
)

foreach ($item in $VideoMap) {
    Encode-Clip `
        -InputPath (Join-Path $Root "video\$($item.Source)") `
        -OutputVideo (Join-Path $VideosOut "$($item.Slug).mp4") `
        -OutputPoster (Join-Path $PostersOut "$($item.Slug).jpg") `
        -ScaleFilter "scale='min(1280,iw)':-2" `
        -Crf 28 `
        -PosterTime $item.Poster
}

Write-Host ">>> Media optimization complete! File sizes:" -ForegroundColor Green
Get-ChildItem $PublicMedia -Recurse -File | Select-Object Name, @{Name="MB";Expression={[math]::Round($_.Length/1MB,2)}} | Format-Table -AutoSize
