@echo off
setlocal

cd /d "%~dp0"

echo Building the React app...
call npm run build
if errorlevel 1 (
    echo.
    echo Build failed.
    pause
    exit /b 1
)

echo.
echo Build completed successfully. You can now run run.bat to launch the app.
pause

endlocal
