#!/bin/bash

# FoxBreath AI - One-Click Downloader for macOS and Linux
# This script downloads FoxBreath AI and sets it up on your Desktop

set -e

echo ""
echo "========================================"
echo " FoxBreath AI - Unix Downloader"
echo "========================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Git is not installed"
    echo "Please install Git:"
    echo "  macOS: brew install git"
    echo "  Linux: sudo apt-get install git"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Git found:"
git --version

# Determine Desktop path
if [ "$(uname)" == "Darwin" ]; then
    # macOS
    DESKTOP="$HOME/Desktop"
else
    # Linux
    DESKTOP="$HOME/Desktop"
    if [ ! -d "$DESKTOP" ]; then
        DESKTOP="$HOME"
    fi
fi

# Create foxbreath.ai folder on Desktop
FOXBREATH_PATH="$DESKTOP/foxbreath.ai"

if [ -d "$FOXBREATH_PATH" ]; then
    echo -e "${YELLOW}[INFO]${NC} Updating existing FoxBreath AI installation..."
    cd "$FOXBREATH_PATH"
    git pull origin main
else
    echo -e "${YELLOW}[INFO]${NC} Creating foxbreath.ai folder on Desktop..."
    mkdir -p "$FOXBREATH_PATH"
    cd "$FOXBREATH_PATH"
    echo -e "${YELLOW}[INFO]${NC} Downloading FoxBreath AI..."
    git clone https://github.com/catandfoxstudios/foxbreath.git .
fi

echo ""
echo "========================================"
echo " Download Complete!"
echo "========================================"
echo ""
echo "FoxBreath AI is now in:"
echo "  $FOXBREATH_PATH"
echo ""
echo "Next steps:"
echo "  1. Open the foxbreath.ai folder"
echo "  2. Run: ./install-unix.sh"
echo "  3. Follow the setup prompts"
echo ""
echo "For more info, see INSTALL.md in the folder"
echo ""
