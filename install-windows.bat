@echo off
REM FoxBreath AI - One-Click Installer for Windows
REM This script sets up FoxBreath AI on your Windows machine

setlocal enabledelayedexpansion

echo.
echo ========================================
echo  FoxBreath AI - Windows Installer
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git is not installed or not in PATH
    echo Please install Git from https://git-scm.com/
    pause
    exit /b 1
)

echo [OK] Git found:
git --version

REM Check if pnpm is installed, if not install it
pnpm --version >nul 2>&1
if errorlevel 1 (
    echo [INFO] Installing pnpm...
    npm install -g pnpm
) else (
    echo [OK] pnpm found:
    pnpm --version
)

REM Clone or update the repository
if exist "foxbreath-ai" (
    echo [INFO] Updating existing FoxBreath AI installation...
    cd foxbreath-ai
    git pull origin main
) else (
    echo [INFO] Cloning FoxBreath AI repository...
    git clone https://github.com/foxbreath-ai/foxbreath-ai.git
    cd foxbreath-ai
)

REM Install dependencies
echo [INFO] Installing dependencies...
pnpm install

REM Build the project
echo [INFO] Building FoxBreath AI...
pnpm build

echo.
echo ========================================
echo  Installation Complete!
echo ========================================
echo.
echo To start the development server, run:
echo   cd foxbreath-ai
echo   pnpm dev
echo.
echo To build for production, run:
echo   pnpm build
echo.
echo For more information, visit: https://foxbreath.ai
echo.
pause
