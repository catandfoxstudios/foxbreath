@echo off
REM FoxBreath AI - One-Click Downloader for Windows
REM This script downloads FoxBreath AI and sets it up on your Desktop

setlocal enabledelayedexpansion

echo.
echo ========================================
echo  FoxBreath AI - Windows Downloader
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git is not installed or not in PATH
    echo Please install Git from https://git-scm.com/
    echo Then run this script again.
    pause
    exit /b 1
)

echo [OK] Git found:
git --version

REM Get Desktop path
for /f "tokens=3" %%A in ('reg query "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\Shell Folders" /v Desktop ^| findstr /i desktop') do set DESKTOP=%%A

REM Create foxbreath.ai folder on Desktop
set FOXBREATH_PATH=%DESKTOP%\foxbreath.ai
if exist "%FOXBREATH_PATH%" (
    echo [INFO] Updating existing FoxBreath AI installation...
    cd /d "%FOXBREATH_PATH%"
    git pull origin main
) else (
    echo [INFO] Creating foxbreath.ai folder on Desktop...
    mkdir "%FOXBREATH_PATH%"
    cd /d "%FOXBREATH_PATH%"
    echo [INFO] Downloading FoxBreath AI...
    git clone https://github.com/catandfoxstudios/foxbreath.git .
)

echo.
echo ========================================
echo  Download Complete!
echo ========================================
echo.
echo FoxBreath AI is now in:
echo   %FOXBREATH_PATH%
echo.
echo Next steps:
echo   1. Open the foxbreath.ai folder
echo   2. Double-click install-windows.bat
echo   3. Follow the setup prompts
echo.
echo For more info, see INSTALL.md in the folder
echo.
pause
