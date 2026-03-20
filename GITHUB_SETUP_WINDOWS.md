# FoxBreath AI — GitHub Setup for Windows (Step-by-Step)

This guide is **Windows-only** with batch commands that work in Command Prompt. No Unix commands, no confusion.

## Step 1: Create the Repository on GitHub

**IMPORTANT: Do this FIRST before running any commands!**

1. Go to [github.com/new](https://github.com/new)
2. Fill in:
   - **Repository name:** `foxbreath`
   - **Owner:** Select `catandfoxstudios` (your organization)
   - **Description:** "Privacy-first AI companion"
   - **Public:** Yes (so users can download)
3. Click **"Create repository"**
4. You'll see a page with setup instructions — **copy the HTTPS URL** (it should look like `https://github.com/catandfoxstudios/foxbreath.git`)

## Step 2: Open Command Prompt

1. Press `Win + R`
2. Type `cmd` and press Enter
3. You should see: `C:\Users\YourName>`

## Step 3: Navigate to Your Desktop

Copy and paste this command:

```
cd Desktop
```

Press Enter. You should see: `C:\Users\YourName\Desktop>`

## Step 4: Clone the Repository

Copy and paste this command (replace with your actual repo URL):

```
git clone https://github.com/catandfoxstudios/foxbreath.git
```

Press Enter. You should see:
```
Cloning into 'foxbreath'...
...
done.
```

If you get an error, make sure:
- The repository URL is correct
- The repository actually exists on GitHub (check Step 1)

## Step 5: Enter the Folder

Copy and paste:

```
cd foxbreath
```

Press Enter. You should see: `C:\Users\YourName\Desktop\foxbreath>`

## Step 6: Configure Git (First Time Only)

Copy and paste these commands one at a time:

```
git config --global user.name "Your Name"
```

Press Enter. Then:

```
git config --global user.email "your-email@example.com"
```

Press Enter. (Replace with your actual name and email)

## Step 7: Copy FoxBreath AI Files

This is the tricky part. You need to copy all the FoxBreath AI files into this folder.

**Option A: Using Windows Explorer (Easiest)**

1. Open Windows Explorer
2. Navigate to where you downloaded FoxBreath AI (or where the files are)
3. Select ALL files and folders (Ctrl+A)
4. Copy them (Ctrl+C)
5. Navigate to `C:\Users\YourName\Desktop\foxbreath`
6. Paste them (Ctrl+V)

**Option B: Using Command Prompt**

If you know the path to your FoxBreath AI files, use this command:

```
xcopy "C:\path\to\foxbreath-ai\*" "." /E /I /Y
```

Replace `C:\path\to\foxbreath-ai` with the actual path where your FoxBreath AI files are.

Example:
```
xcopy "C:\Users\TheJe\Downloads\foxbreath-ai\*" "." /E /I /Y
```

## Step 8: Check the Files

To verify the files copied correctly, type:

```
dir
```

Press Enter. You should see files like:
- `app/`
- `components/`
- `package.json`
- `README.md`
- `INSTALL.md`
- `index.html`
- etc.

## Step 9: Add Files to Git

Copy and paste:

```
git add .
```

Press Enter.

## Step 10: Create a Commit

Copy and paste:

```
git commit -m "Initial FoxBreath AI commit: full app with installers and landing page"
```

Press Enter.

## Step 11: Push to GitHub

Copy and paste:

```
git push origin main
```

Press Enter. You'll be prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Paste your Personal Access Token (NOT your GitHub password!)

After you paste the token and press Enter, it should say:
```
Enumerating objects...
Writing objects...
...
done.
```

## Step 12: Verify on GitHub

1. Go to [github.com/catandfoxstudios/foxbreath](https://github.com/catandfoxstudios/foxbreath)
2. You should see all your files there!
3. ✅ Success!

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Repository not found" | Make sure you created the repo on GitHub first (Step 1) |
| "Permission denied" | Make sure you're using the Personal Access Token, not your password |
| "fatal: not a git repository" | Make sure you're in the `foxbreath` folder (see Step 5) |
| "xcopy not found" | Use Option A (Windows Explorer) instead |
| Files didn't copy | Make sure the path in the `xcopy` command is correct |

## Next Steps

Once your code is on GitHub:

1. Go to [github.com/catandfoxstudios/foxbreath/settings/pages](https://github.com/catandfoxstudios/foxbreath/settings/pages)
2. Select **"Deploy from a branch"**
3. Select **`main`** branch and **`/ (root)`** folder
4. Click **Save**
5. Wait 1-2 minutes, then visit `https://catandfoxstudios.github.io/foxbreath/` to see your landing page live!

---

**That's it!** You've successfully pushed FoxBreath AI to GitHub. 🎉

**Questions?** Reply and I'll help you debug!
