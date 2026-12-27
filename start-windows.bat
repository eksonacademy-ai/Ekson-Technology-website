@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required. Install LTS from https://nodejs.org/ & pause & exit /b 1)
if not exist node_modules call npm install || (pause & exit /b 1)
call npm run build || (pause & exit /b 1)
call npx vite preview --host 127.0.0.1 --port 4173 --open
pause
