@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 20 or newer from https://nodejs.org first. & pause & exit /b 1)
if not exist node_modules call npm install
call npm run dist
echo Installer is in the dist folder.
pause
