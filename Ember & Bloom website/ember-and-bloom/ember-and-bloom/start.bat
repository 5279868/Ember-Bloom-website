@echo off
title Ember and Bloom
cd /d "%~dp0"

if not exist package.json (
  echo Please extract the whole zip first, then open start.bat from the extracted folder.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get the LTS version from https://nodejs.org then open start.bat again.
  echo To view the site without Node.js, open Ember-and-Bloom.html instead.
  pause
  exit /b 1
)

if not exist "node_modules\.package-lock.json" (
  echo First run: installing packages. This happens only once and needs internet.
  call npm install
  if errorlevel 1 (
    echo.
    echo Installation failed. Check your internet connection and open start.bat again.
    pause
    exit /b 1
  )
)

echo Starting the site. Your browser will open by itself.
echo Keep this window open while you work. Close it to stop the site.
call npm run dev
pause
