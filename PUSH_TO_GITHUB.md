# Push to GitHub Instructions

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Fill in the details:
   - **Repository name**: `invoice-extractor`
   - **Description**: `TypeScript script to automatically extract invoice emails and attachments from macOS Mail.app`
   - **Visibility**: Public (or Private if you prefer)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click **Create repository**

## Step 2: Push to GitHub

After creating the repository on GitHub, run these commands:

```bash
cd ~/Github/invoice-extractor

# Add the remote repository
git remote add origin https://github.com/marekmajerski/invoice-extractor.git

# Push to GitHub
git push -u origin main
```

## Alternative: Using SSH

If you prefer SSH:

```bash
cd ~/Github/invoice-extractor

# Add the remote repository (SSH)
git remote add origin git@github.com:marekmajerski/invoice-extractor.git

# Push to GitHub
git push -u origin main
```

## Verify

After pushing, visit:
https://github.com/marekmajerski/invoice-extractor

You should see all your files including:
- README.md
- mail-invoice-extractor.ts
- test-mail-connection.ts
- Documentation files
- package.json
- And more!

## Quick Command (Copy & Paste)

```bash
cd ~/Github/invoice-extractor && \
git remote add origin https://github.com/marekmajerski/invoice-extractor.git && \
git push -u origin main
```

## Troubleshooting

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/marekmajerski/invoice-extractor.git
git push -u origin main
```

### If you need to authenticate
GitHub may ask for your credentials. Use a Personal Access Token instead of your password:
1. Go to https://github.com/settings/tokens
2. Generate a new token with `repo` scope
3. Use the token as your password when prompted

---

**Your repository is ready to push!** 🚀

