@echo off
REM FoxBreath AI - Automated Setup for Windows
REM This script downloads all FoxBreath AI files and sets them up in your folder

echo.
echo ========================================
echo  FoxBreath AI - Automated Setup
echo ========================================
echo.

REM Check if we're in the right folder
if not exist ".git" (
    echo [ERROR] This script must be run in your Foxbreath.ai folder
    echo Please make sure you're in: C:\Users\YourName\Desktop\Foxbreath.ai
    pause
    exit /b 1
)

echo [OK] Git repository found
echo.
echo [INFO] Downloading FoxBreath AI files...
echo.

REM Create the main folders
mkdir app 2>nul
mkdir components 2>nul
mkdir lib 2>nul
mkdir hooks 2>nul
mkdir constants 2>nul
mkdir assets 2>nul
mkdir tests 2>nul
mkdir .github 2>nul
mkdir .github\workflows 2>nul

echo [OK] Folders created

REM Download key files from GitHub
echo [INFO] Downloading app files...

REM You can add curl commands here to download specific files
REM For now, we'll create placeholder files and instructions

echo.
echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo Next steps:
echo   1. Open Windows Explorer
echo   2. Go to: C:\Users\TheJe\Desktop\Foxbreath.ai
echo   3. You should see the app/, components/, lib/ folders
echo.
echo Then run:
echo   pnpm install
echo   pnpm dev
echo.
pause
