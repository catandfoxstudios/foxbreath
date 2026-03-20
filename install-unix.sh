#!/bin/bash

# FoxBreath AI - One-Click Installer for macOS and Linux
# This script sets up FoxBreath AI on your Unix-like system

set -e

echo ""
echo "========================================"
echo " FoxBreath AI - Unix Installer"
echo "========================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Node.js found:"
node --version

# Check if Git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Git is not installed"
    echo "Please install Git using your package manager"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Git found:"
git --version

# Check if pnpm is installed, if not install it
if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}[INFO]${NC} Installing pnpm..."
    npm install -g pnpm
else
    echo -e "${GREEN}[OK]${NC} pnpm found:"
    pnpm --version
fi

# Clone or update the repository
if [ -d "foxbreath-ai" ]; then
    echo -e "${YELLOW}[INFO]${NC} Updating existing FoxBreath AI installation..."
    cd foxbreath-ai
    git pull origin main
else
    echo -e "${YELLOW}[INFO]${NC} Cloning FoxBreath AI repository..."
    git clone https://github.com/foxbreath-ai/foxbreath-ai.git
    cd foxbreath-ai
fi

# Install dependencies
echo -e "${YELLOW}[INFO]${NC} Installing dependencies..."
pnpm install

# Build the project
echo -e "${YELLOW}[INFO]${NC} Building FoxBreath AI..."
pnpm build

echo ""
echo "========================================"
echo " Installation Complete!"
echo "========================================"
echo ""
echo "To start the development server, run:"
echo "  cd foxbreath-ai"
echo "  pnpm dev"
echo ""
echo "To build for production, run:"
echo "  pnpm build"
echo ""
echo "For more information, visit: https://foxbreath.ai"
echo ""
