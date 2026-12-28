@echo off
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to preview locally. Install LTS from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)

echo Building EKSON Technology website...
call npm run build
if errorlevel 1 (
  echo Build failed. Please review the error above.
  pause
  exit /b 1
)

echo Starting local preview server...
call npx vite preview --host 127.0.0.1 --port 4173 --open
pause
