@echo off
cd /d "%~dp0"
title Next Level Gafsa

echo ===============================
echo   Next Level Gafsa - Dev Server
echo ===============================
echo.

:: Install dependencies if node_modules is missing
if not exist "node_modules" (
    echo [1/2] Installing dependencies... this may take a minute.
    echo.
    npm install
    echo.
)

:: Start the dev server in this window, open browser after delay
echo [2/2] Starting dev server...
echo.
start "" cmd /c "timeout /t 8 /nobreak >nul && start http://localhost:3000"
npm run dev
