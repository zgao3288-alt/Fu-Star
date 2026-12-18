@echo off
setlocal
cd /d "%~dp0"
set "APP=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%APP%" set "APP=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if not exist "%APP%" set "APP=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%APP%" set "APP=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not exist "%APP%" (start "" "index.html" & exit /b)
start "" "%APP%" --user-data-dir="%LOCALAPPDATA%\QishanCampus\Renderer" --no-first-run --no-default-browser-check --force-high-performance-gpu --use-angle=d3d11 --app="file:///%CD:\=/%/index.html"
