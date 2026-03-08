# Git & GitHub Push - Step-by-Step Guide

## Before You Start

1. Create a **new repository on GitHub** (empty, no README)
2. Copy the repository URL from GitHub (e.g., `https://github.com/yourname/creatrix.git`)
3. Make sure you have Git installed on Windows

---

## Step-by-Step Terminal Commands

### Step 1: Navigate to Your Project Folder
```bash
cd ~/creatrix-vscode
```
Or if using full path:
```bash
cd /c/Users/YourUsername/path/to/creatrix-vscode
```

### Step 2: Check Current Status
```bash
git status
```
Expected output: `fatal: not a git repository`

### Step 3: Initialize Git Repository
```bash
git init
```
Expected output: `Initialized empty Git repository in /path/to/creatrix-vscode/.git/`

### Step 4: Create .gitignore File (IMPORTANT - Exclude node_modules and sensitive files)
```bash
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
echo "dist/" >> .gitignore
echo "build/" >> .gitignore
echo ".DS_Store" >> .gitignore
echo "uploads/" >> .gitignore
```

### Step 5: Configure Git User (One-time setup)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Verify configuration:
```bash
git config --global --list
```

### Step 6: Add All Files to Staging
```bash
git add .
```

Check what will be committed:
```bash
git status
```

### Step 7: Create Initial Commit
```bash
git commit -m "Initial commit: CREATRIX fullstack project setup with frontend (React + Vite) and backend (Node.js + Express)"
```

### Step 8: Rename Branch to Main (if needed)
Check current branch:
```bash
git branch -M main
```

Verify:
```bash
git branch
```

### Step 9: Add Remote GitHub Repository
**Replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and repository name:**

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

Example:
```bash
git remote add origin https://github.com/johndoe/creatrix.git
```

Verify connection:
```bash
git remote -v
```

Expected output:
```
origin  https://github.com/YOUR_USERNAME/REPO_NAME.git (fetch)
origin  https://github.com/YOUR_USERNAME/REPO_NAME.git (push)
```

### Step 10: Push to GitHub
```bash
git push -u origin main
```

If prompted for authentication:
- GitHub will open a browser or ask for personal access token
- Use your GitHub credentials

### Step 11: Verify Push Success
Check Git status:
```bash
git status
```

Expected output:
```
On branch main
Your branch is up to date with 'origin/main'.
nothing to commit, working tree clean
```

View commit log:
```bash
git log --oneline
```

View remote branches:
```bash
git branch -a
```

---

## Complete Command Sequence (Copy & Paste)

Run these commands one by one in your terminal:

```bash
cd ~/creatrix-vscode

git init

echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
echo "dist/" >> .gitignore
echo "build/" >> .gitignore
echo ".DS_Store" >> .gitignore
echo "uploads/" >> .gitignore

git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

git add .

git commit -m "Initial commit: CREATRIX fullstack project setup"

git branch -M main

git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

git push -u origin main

git status
```

---

## Verification Commands

After pushing, run these to confirm everything worked:

### Check Status (Should show "Your branch is up to date")
```bash
git status
```

### View Commit History
```bash
git log --oneline --graph --all
```

### Check Remote Connection
```bash
git remote -v
```

### List All Branches
```bash
git branch -a
```

### View Latest Commit Details
```bash
git show HEAD
```

---

## Troubleshooting

### Error: "fatal: not a git repository"
✅ Run `git init` again

### Error: "remote origin already exists"
Remove and re-add:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Error: "Authentication failed"
Generate Personal Access Token:
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (with `repo` scope)
3. Use token as password when prompted

### Pushing node_modules by mistake?
1. Remove from tracking:
```bash
git rm -r --cached node_modules/
git rm -r --cached .env
```
2. Commit:
```bash
git commit -m "Remove node_modules and .env from tracking"
```
3. Push again:
```bash
git push -u origin main
```

---

## After First Push

### For future commits:
```bash
git add .
git commit -m "Your commit message"
git push
```

### Create a feature branch:
```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "Add your feature"
git push -u origin feature/your-feature-name
```

---

## Expected Final Output

```
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

**Your project is now on GitHub! 🎉**
