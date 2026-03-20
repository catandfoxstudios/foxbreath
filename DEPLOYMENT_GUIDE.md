# FoxBreath AI — Complete Deployment Guide

This guide walks you through everything needed to launch FoxBreath AI: from pushing code to GitHub, to creating a one-click installer, to deploying your landing page.

## Overview

The deployment process has three main steps:

1. **Push code to GitHub** — Upload your FoxBreath AI code to `catandfoxstudios/foxbreath`
2. **Create one-click installers** — Users can download and run installers on their machines
3. **Deploy landing page** — Your website goes live at `foxbreath.ai`

---

## Phase 1: Push Code to GitHub (One-Time Setup)

### What You'll Do
- Create a Personal Access Token (secure, no password sharing)
- Clone your GitHub repository
- Copy FoxBreath AI code into it
- Push to GitHub

### Step-by-Step

**1. Create a Personal Access Token**

- Go to [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens)
- Click **"Generate new token"** → **"Generate new token (classic)"**
- Name it: `FoxBreath AI Deploy`
- Select these scopes:
  - ✅ `repo` (full control of private repositories)
  - ✅ `workflow` (update GitHub Action workflows)
- Click **"Generate token"** and **copy it** (you'll only see it once!)

**2. Clone Your Repository**

```bash
git clone https://github.com/catandfoxstudios/foxbreath.git
cd foxbreath
```

**3. Copy FoxBreath AI Code**

Copy all files from the FoxBreath AI project into your `foxbreath` folder:

**On Mac/Linux:**
```bash
cp -r /path/to/foxbreath-ai/* /path/to/foxbreath/
```

**On Windows:**
```bash
xcopy C:\path\to\foxbreath-ai\* C:\path\to\foxbreath\ /E /I
```

**4. Configure Git (First Time Only)**

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

**5. Push to GitHub**

```bash
cd foxbreath
git add .
git commit -m "Initial FoxBreath AI commit: full app with installers and landing page"
git push origin main
```

When prompted:
- **Username:** Your GitHub username
- **Password:** Paste the Personal Access Token (not your actual password!)

**6. Verify on GitHub**

Go to [github.com/catandfoxstudios/foxbreath](https://github.com/catandfoxstudios/foxbreath) and confirm all files are there. ✅

---

## Phase 2: Enable GitHub Pages (Landing Page)

Your `index.html` will automatically become your landing page!

**1. Go to Repository Settings**

- Navigate to [github.com/catandfoxstudios/foxbreath/settings/pages](https://github.com/catandfoxstudios/foxbreath/settings/pages)

**2. Configure GitHub Pages**

- Under "Source," select **"Deploy from a branch"**
- Select **`main`** branch and **`/ (root)`** folder
- Click **Save**

**3. Wait for Deployment**

- GitHub will deploy your site in 1-2 minutes
- You'll see a green checkmark when it's live
- Visit `https://catandfoxstudios.github.io/foxbreath/` to see your landing page

**4. (Optional) Add Custom Domain**

If you own `foxbreath.ai`:
- Go to your domain registrar (GoDaddy, Namecheap, etc.)
- Add a CNAME record pointing to `catandfoxstudios.github.io`
- In GitHub Pages settings, enter `foxbreath.ai` in the "Custom domain" field
- GitHub will automatically create a CNAME file

---

## Phase 3: One-Click Installers

Users can now download and run the installers!

### For Windows Users

1. Download `download-windows.bat` from your GitHub repo
2. Double-click it
3. It automatically creates a `foxbreath.ai` folder on their Desktop
4. They then run `install-windows.bat` to set up the app

### For Mac/Linux Users

1. Download `download-unix.sh` from your GitHub repo
2. Open Terminal and run: `chmod +x download-unix.sh && ./download-unix.sh`
3. It automatically creates a `foxbreath.ai` folder on their Desktop
4. They then run `./install-unix.sh` to set up the app

---

## Phase 4: Continuous Deployment (Automatic)

Every time you push code to GitHub, the following happens automatically:

1. **Tests run** — All unit tests execute
2. **TypeScript checks** — Code is validated
3. **Landing page deploys** — Your `index.html` updates live
4. **GitHub Pages refreshes** — Users see the latest version

No manual steps needed! Just push code and it's live.

---

## Updating Your App

After the initial setup, updating is simple:

```bash
cd foxbreath
# Make changes to your code
git add .
git commit -m "Your update message"
git push origin main
```

That's it! Everything deploys automatically.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Permission denied" when pushing | Use the Personal Access Token, not your password |
| GitHub Pages not showing | Wait 2-3 minutes and refresh. Check Settings → Pages. |
| Installers not working | Make sure the GitHub repo URL is correct in the scripts |
| Tests failing | Run `pnpm test` locally to debug |
| Build errors | Check that all dependencies are installed with `pnpm install` |

---

## Quick Reference

| Task | Command |
|------|---------|
| Push code to GitHub | `git push origin main` |
| View landing page | `https://catandfoxstudios.github.io/foxbreath/` |
| Run tests locally | `pnpm test` |
| Build for production | `pnpm build` |
| Check code quality | `pnpm check` |

---

## Next Steps

1. ✅ Push code to GitHub (Phase 1)
2. ✅ Enable GitHub Pages (Phase 2)
3. ✅ Share installer links with users (Phase 3)
4. ✅ Keep pushing updates (Phase 4)

**You're ready to launch!** 🚀

---

**Questions?** Check the individual guides:
- `GITHUB_SETUP.md` — Detailed GitHub setup
- `INSTALL.md` — Installation troubleshooting
- `README.md` — App documentation

**Built with ❤️ by Cat And Fox Studios, LLC**
