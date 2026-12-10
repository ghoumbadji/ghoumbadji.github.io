# Deploying to `https://ghoumbadji.github.io/`

This guide walks through every step from creating the GitHub repository to deploying and updating your live site via GitHub Pages and GitHub Actions.

---

## Prerequisites

- A GitHub account with username **`ghoumbadji`**
- **Git** installed locally (`git --version`)
- **Node.js 20+** installed locally (via `nvm use 20` if you use nvm)

Verify locally that everything builds cleanly before pushing:

```bash
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog
node -v        # should be >= 20.x
npm run build  # runs astro check && astro build
```

---

## Step 1: Create the Repository on GitHub

1. Go to https://github.com/new.
2. Set **Repository name** to **`ghoumbadji.github.io`** (exact match required for a root user site).
3. Set visibility to **Public** (required for free GitHub Pages).
4. Leave **Initialize this repository with a README / .gitignore / license** **unchecked** (you already have them locally).
5. Click **Create repository**.

---

## Step 2: Initialize Git and Push Your Code

From inside your blog folder (`~/.gemini/antigravity/scratch/georges-houmbadji-blog`), run:

```bash
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

git init
git branch -M main
git add -A
git status   # verify node_modules/, dist/, .astro/ are ignored
git commit -m "chore: initial commit for ghoumbadji.github.io"
```

Connect the remote and push to `main`:

- **Using SSH (recommended if you have an SSH key on GitHub)**:
  ```bash
  git remote add origin git@github.com:ghoumbadji/ghoumbadji.github.io.git
  git push -u origin main
  ```
- **Or using HTTPS**:
  ```bash
  git remote add origin https://github.com/ghoumbadji/ghoumbadji.github.io.git
  git push -u origin main
  ```

---

## Step 3: Enable GitHub Pages via GitHub Actions

1. Open your repository on GitHub: `https://github.com/ghoumbadji/ghoumbadji.github.io`.
2. Click **Settings** (top tab bar).
3. In the left sidebar, click **Pages** (under *Code and automation*).
4. Under **Build and deployment -> Source**, select **GitHub Actions** (do **not** select *Deploy from a branch*).

> **Why GitHub Actions?** Your repository already includes `.github/workflows/deploy.yml`, which automatically installs dependencies, runs `astro build` on Node 24, and deploys the static `dist/` output to GitHub Pages on every push to `main`.

---

## Step 4: Trigger and Verify the First Deployment

1. Open the **Actions** tab in your GitHub repository.
2. You should see the workflow **Deploy to GitHub Pages** running automatically from your push.
   - If it did not start (for example, if you enabled GitHub Pages *after* pushing), click **Deploy to GitHub Pages** in the left sidebar -> **Run workflow** -> **Run workflow** on `main`.
3. Wait ~1-2 minutes until both `build` and `deploy` jobs show green checkmarks.
4. Visit **`https://ghoumbadji.github.io/`**!

### Post-Launch Quick Verification Checklist

- [ ] Homepage loads cleanly with the rounded-square portrait, `About me`, sticky right **News** sidebar, and latest blog articles.
- [ ] Navigation works across **About**, **Blog**, **Research**, **Talks**, and **Thoughts**.
- [ ] Article pages render KaTeX math, code copy buttons, and the collapsible left **Table of Contents**.
- [ ] RSS feed is live at `https://ghoumbadji.github.io/rss.xml`.
- [ ] Sitemap is live at `https://ghoumbadji.github.io/sitemap-index.xml`.
- [ ] Custom 404 page appears on an invalid path (e.g., `https://ghoumbadji.github.io/does-not-exist`).

---

## Step 5: Everyday Update Workflow

Whenever you publish a new article (see `Add_a_blog_post.md`), add a thought, or update `News` / `Research` / `Talks`:

```bash
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog
npm run build
git add -A
git commit -m "content(blog): add <your title>"
git push origin main
```

GitHub Actions automatically rebuilds and publishes the updated site within ~1 minute.

---

## Optional: Enforce HTTPS & Custom Domain

- **HTTPS**: In **Settings -> Pages**, verify **Enforce HTTPS** is checked once GitHub provisions the TLS certificate (usually within a few minutes of first deploy).
- **Custom domain** (later, if you buy a domain such as `georgeshoumbadji.com`):
  1. Add the domain under **Settings -> Pages -> Custom domain**.
  2. Update `site` in `astro.config.mjs` and `public/robots.txt` to match your custom domain, then push to `main`.

---

## Troubleshooting

- **Build fails locally with `Node.js v18 is not supported`**: Run `nvm use 20` before `npm run dev` or `npm run build`.
- **404 on GitHub Pages right after pushing**: Confirm the repository is named **exactly** `ghoumbadji.github.io`, is **Public**, and **Settings -> Pages -> Source** is set to **GitHub Actions**.
- **Workflow permission error**: Go to **Settings -> Actions -> General -> Workflow permissions** and ensure **Read and write permissions** (or standard Pages token permissions defined in `.github/workflows/deploy.yml`) are allowed.
