# Deployment Guide

This guide explains how to host Akash's portfolio website on different platforms. Because the code has been pre-configured with relative assets (`base: "./"` in `vite.config.js`), the same build works seamlessly on any subpath or root domain.

---

## 🐙 Option 1: GitHub Pages (Recommended)

GitHub Pages hosts sites directly from your repository. Since your username is **`tvakash021-lang`**, you can deploy this in two ways:
1. **User Page** (hosted at `https://tvakash021-lang.github.io/`)
2. **Project Page** (hosted at `https://tvakash021-lang.github.io/<repo-name>/`)

### Step-by-Step GitHub Pages Deployment:

1. **Initialize Git & Add Files:**
   Open your terminal in the project directory:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of premium portfolio"
   ```

2. **Create a Repository on GitHub:**
   Go to GitHub and create a new repository.
   - If you want it as your primary user profile page, name the repo exactly: **`tvakash021-lang.github.io`**
   - If you want it as a project sub-page, you can name it anything, like **`portfolio`**

3. **Link Your Local Code to GitHub:**
   Run the following commands (replace `<repo-name>` with your repository name):
   ```bash
   git branch -M main
   git remote add origin https://github.com/tvakash021-lang/<repo-name>.git
   git push -u origin main
   ```

4. **Deploy the Site:**
   We have installed the `gh-pages` package and set up a deployment script in `package.json`. Simply run:
   ```bash
   npm run deploy
   ```
   *What this script does:* It runs `npm run build` to bundle your code, then pushes the compiled `dist/` files to a secure `gh-pages` branch on GitHub.

5. **Verify GitHub Pages settings:**
   - Go to your repository on GitHub.
   - Navigate to **Settings** > **Pages** (under the "Code and automation" section).
   - Ensure the **Build and deployment** Source is set to **Deploy from a branch**.
   - Check that the Branch is set to **`gh-pages`** / **`/ (root)`**.
   - Within 1-2 minutes, your portfolio will be live at `https://tvakash021-lang.github.io/` or `https://tvakash021-lang.github.io/<repo-name>/`!

---

## ⚡ Option 2: Vercel

Vercel provides premium hosting with automatic preview links.

### Connect via GitHub GUI (easiest):
1. Sign in to [Vercel](https://vercel.com/) using your GitHub account.
2. Click **Add New** > **Project**.
3. Import your portfolio repository from the list.
4. Vercel automatically detects the Vite framework. Keep all default build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Your site will be live on a custom `.vercel.app` domain within 30 seconds!

---

## 🌐 Option 3: Netlify

Netlify supports direct folder drops and automatic GitHub builds.

### Deploy by dragging dist/ folder:
1. Run the build script in your terminal to create the static assets folder:
   ```bash
   npm run build
   ```
2. Log in to [Netlify](https://www.netlify.com/).
3. Go to the **Sites** tab and scroll to the bottom.
4. Drag and drop the newly created **`dist`** directory from your project folder into the Netlify upload area.
5. Your site is deployed instantly!
