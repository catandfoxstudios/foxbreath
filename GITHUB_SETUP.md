# FoxBreath AI — GitHub Setup Guide

This guide walks you through pushing the FoxBreath AI code to your GitHub repository (`catandfoxstudios/foxbreath`) securely, without sharing passwords.

## Step 1: Create a Personal Access Token (Secure Alternative to Password)

1. Go to [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens)
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `FoxBreath AI Deploy`
4. Select these scopes:
   - ✅ `repo` (full control of private repositories)
   - ✅ `workflow` (update GitHub Action workflows)
5. Click **"Generate token"**
6. **Copy the token** (you'll only see it once!)
7. **Save it somewhere safe** (you'll need it in Step 3)

## Step 2: Clone Your Repository Locally

Open Terminal/Command Prompt and run:

```bash
git clone https://github.com/catandfoxstudios/foxbreath.git
cd foxbreath
```

If the folder is empty, that's fine — we'll add the FoxBreath AI code next.

## Step 3: Add FoxBreath AI Code to Your Repository

Copy all files from the FoxBreath AI project into your `foxbreath` folder:

```bash
# Copy the entire FoxBreath AI project into your repo
cp -r /path/to/foxbreath-ai/* /path/to/foxbreath/
```

On Windows, use:
```bash
xcopy C:\path\to\foxbreath-ai\* C:\path\to\foxbreath\ /E /I
```

## Step 4: Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

## Step 5: Push Code to GitHub

```bash
cd foxbreath
git add .
git commit -m "Initial FoxBreath AI commit: full app with installers and landing page"
git push origin main
```

When prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Paste the Personal Access Token you created in Step 1 (not your actual password!)

## Step 6: Verify on GitHub

1. Go to [github.com/catandfoxstudios/foxbreath](https://github.com/catandfoxstudios/foxbreath)
2. You should see all the FoxBreath AI files there
3. ✅ Done! Your code is now on GitHub

## Step 7: Enable GitHub Pages (for Landing Page)

1. Go to your repo → **Settings** → **Pages**
2. Under "Source," select **"Deploy from a branch"**
3. Select **`main`** branch and **`/ (root)`** folder
4. Click **Save**
5. Wait 1-2 minutes, then visit `https://catandfoxstudios.github.io/foxbreath/` to see your landing page live!

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Permission denied" | Make sure you used the Personal Access Token, not your password |
| "Repository not found" | Check that the repo exists at `github.com/catandfoxstudios/foxbreath` |
| "fatal: not a git repository" | Run `git init` in the folder first |
| GitHub Pages not showing | Wait 2-3 minutes and refresh. Check Settings → Pages to confirm it's enabled |

## Next Steps

Once your code is on GitHub, the one-click installer scripts will work perfectly:
- They'll clone from `https://github.com/catandfoxstudios/foxbreath.git`
- Users can download and run the installer on their machines
- Everything will be set up automatically!

---

**Questions?** This is a one-time setup. After this, you can push updates anytime with:
```bash
git add .
git commit -m "Your message here"
git push origin main
```

**Built with ❤️ by Cat And Fox Studios, LLC**
