param(
    [Parameter(Mandatory=$true)]
    [string]$remoteUrl
)

Write-Host "Memulai deploy..." -ForegroundColor Cyan

if (-not (Test-Path -Path .git)) {
    git init
    git branch -M main
    Write-Host "Git repository dibuat dan branch 'main' ditetapkan." -ForegroundColor Green
} else {
    Write-Host "Git repository sudah ada." -ForegroundColor Yellow
}

$existingRemote = git remote
if ($existingRemote -notmatch 'origin') {
    git remote add origin $remoteUrl
    Write-Host "Remote 'origin' ditambahkan: $remoteUrl" -ForegroundColor Green
} else {
    Write-Host "Remote 'origin' sudah ada." -ForegroundColor Yellow
}

git add .
git commit -m "Deploy portofolio"

git push -u origin main

Write-Host "Deploy selesai. Periksa GitHub untuk konfirmasi." -ForegroundColor Green
