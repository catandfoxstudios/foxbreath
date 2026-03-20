# FoxBreath AI — Installation Guide

Welcome to FoxBreath AI! This guide will help you get up and running in minutes.

## Quick Start (One-Click Installers)

### Windows
1. Download `install-windows.bat` from the repository
2. Double-click `install-windows.bat`
3. Follow the prompts
4. Once complete, run: `pnpm dev` to start the development server

### macOS & Linux
1. Download `install-unix.sh` from the repository
2. Open Terminal and navigate to the download directory
3. Run: `./install-unix.sh`
4. Once complete, run: `pnpm dev` to start the development server

## Manual Installation

If the one-click installers don't work, follow these steps:

### Prerequisites
- **Node.js** (v18+) — [Download](https://nodejs.org/)
- **Git** — [Download](https://git-scm.com/)
- **pnpm** (package manager) — Install with: `npm install -g pnpm`

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/foxbreath-ai/foxbreath-ai.git
   cd foxbreath-ai
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start the development server:**
   ```bash
   pnpm dev
   ```

4. **Open in your browser:**
   - Web: `http://localhost:8081`
   - Mobile (Expo Go): Scan the QR code with your phone

## Building for Production

To create an optimized production build:

```bash
pnpm build
```

## Troubleshooting

### "Node.js not found"
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal after installation

### "Git not found"
- Install Git from [git-scm.com](https://git-scm.com/)
- Restart your terminal after installation

### "pnpm not found"
- Install pnpm globally: `npm install -g pnpm`

### Port 8081 already in use
- Change the port: `EXPO_PORT=8082 pnpm dev`

### Build fails with "out of memory"
- Try: `NODE_OPTIONS=--max-old-space-size=4096 pnpm build`

## Support

- **Website:** [foxbreath.ai](https://foxbreath.ai)
- **Issues:** [GitHub Issues](https://github.com/foxbreath-ai/foxbreath-ai/issues)
- **License:** MIT

---

**Built with ❤️ by Cat And Fox Studios, LLC**
