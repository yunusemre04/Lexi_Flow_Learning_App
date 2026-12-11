@echo off
setlocal

cd /d "%~dp0"

if not exist "dist\index.html" (
    echo dist\index.html not found. Please run build.bat first.
    pause
    exit /b 1
)

echo Starting the production server for dist...
call npm run preview -- --host 127.0.0.1 --open

endlocal
