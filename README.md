# georges.houmbadji (`github.io`)

A minimalist, static personal blog and research website for **Georges Houmbadji**, built with **Astro**, **TypeScript**, **Tailwind CSS**, and **Markdown/MDX**, ready for **GitHub Pages**.

## Features

- **Swiss Editorial Design**: Pure white background (`#FFFFFF`), **Source Sans Pro** (`Source Sans 3`) typography, a single cultured vermilion accent (`#B83B1D`), hairline dividers, and an optional light/dark mode toggle. Guided by the persisted `ui-ux-pro-max` design system in `design-system/georges.houmbadji/MASTER.md`.
- **Home (`/`)**: Sober editorial hero inspired by [shikun.io](https://shikun.io/) paired with unified Lil'Log-style post cards.
- **About me (`/about`)**: Numbered 2-column layout (`01 / Background`, `02 / Work`, `03 / Expertise`, `04 / Connect`) inspired by [shikun.io/about](https://shikun.io/about).
- **Posts (`/posts`)**:
  - Instant client-side **search bar at the top** supporting combined **keyword + tag filtering** (with keyboard shortcut `/` and shareable `?q=...&tag=...` URLs).
  - Clean Lil'Log-style stacked post cards with reading time estimates.
  - Native **LaTeX math** rendering via KaTeX, **Shiki** syntax highlighting with copy buttons, left sticky Table of Contents, and RSS feed (`/rss.xml`).
- **Projects (`/projects`)**: Minimalist archive grouped by **bold domains**, each with a short description followed by a clean Google Research style row list of clickable project links.
- **Thoughts (`/thoughts`)**: Clickable underlined links grouped by year, opening dedicated thought pages (`/thoughts/[slug]`) or optional external URLs.
- **Automated Deployment**: Ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`) for GitHub Pages.

---

## Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

Check your local versions:

```bash
node -v
npm -v
```

---

## Local Setup & Launch

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start the development server** (with live reload):

   ```bash
   npm run dev
   ```

   Open `http://localhost:4321` in your browser.

3. **Build for production** (runs Astro/TypeScript checks and static build):

   ```bash
   npm run build
   ```

4. **Preview the production build locally**:

   ```bash
   npm run preview
   ```

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   └── favicon.svg                # Site favicon
├── src/
│   ├── components/                # Header, Footer, PostCard, ProjectArea, SocialLinks
│   ├── content/
│   │   ├── posts/                 # Blog posts (.md / .mdx)
│   │   └── thoughts/              # Personal thoughts (.md / .mdx)
│   ├── data/
│   │   ├── site.ts                # Handle, expertise, GitHub & LinkedIn links
│   │   └── projects.ts            # Project domains, descriptions, and links
│   ├── layouts/
│   │   ├── BaseLayout.astro       # Global layout, metadata, white theme & fonts
│   │   └── PostLayout.astro       # Article page layout (TOC, progress bar, code copy)
│   ├── pages/
│   │   ├── index.astro            # Home page (hero + latest posts)
│   │   ├── about.astro            # About me page (01 / Background, 02 / Work, etc.)
│   │   ├── posts/
│   │   │   ├── index.astro        # Posts list with top keyword/tag search
│   │   │   └── [slug].astro       # Individual post route
│   │   ├── projects.astro         # Minimalist Projects page
│   │   ├── thoughts/              # Clickable Thoughts list & individual pages
│   │   └── rss.xml.ts             # RSS feed endpoint
│   ├── styles/
│   │   └── global.css             # Global theme variables, typography, prose styles
│   ├── utils/
│   │   ├── readingTime.ts         # Reading time estimator
│   │   └── url.ts                 # Base path & date formatting helpers
│   └── content.config.ts          # Zod schemas for posts & thoughts
├── astro.config.mjs               # Astro, KaTeX, Shiki, and site URL configuration
└── package.json
```

---

## Customizing Your Content

### 1. Update Your Bio, Expertise, GitHub & LinkedIn (`src/data/site.ts`)

Edit `src/data/site.ts` to update your real URLs (`socials.github`, `socials.linkedin`), homepage lede, bio paragraphs, and expertise cards.

### 2. Add a New Blog Post (`src/content/posts/`)

Create a new `.md` or `.mdx` file in `src/content/posts/`, for example `src/content/posts/my-new-post.md`:

```markdown
---
title: "My New Technical Post"
description: "A concise 1-2 sentence summary shown on the Posts page."
date: 2026-11-20
tags: ["llms", "information-retrieval"]
math: true
draft: false
---

Write your post in standard Markdown. Inline math like $E = mc^2$ and display blocks:

$$
\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

are rendered automatically with KaTeX.
```

- Set `draft: true` to hide a work-in-progress post from production builds.
- Tags added in frontmatter automatically appear in the filter bar at the top of `/posts`.

### 3. Update Projects & Real Project Images (`src/data/projects.ts`)

Edit `OPEN_SOURCE_PROJECTS`, `INDUSTRY_PROJECTS`, and `PUBLICATION_MOCKS` in `src/data/projects.ts`:
- **Open-source projects (`OPEN_SOURCE_PROJECTS`)**: Displayed in the 2-column gallery with GitHub links.
  - To use a **real image** (screenshot, architecture diagram, or cover), drop a `.png`, `.webp`, or `.jpg` (recommended `1280x800` / `16:10`) into `public/images/projects/` and set `image: '/images/projects/your-file.png'`.
  - If `image` is omitted, the card automatically renders a unified Swiss typographic cover matching the rest of the gallery.
- **Industry & applied systems (`INDUSTRY_PROJECTS`)**: Clean section for proprietary or academic systems without public source code.
- **Selected publications (`PUBLICATION_MOCKS`)**: Transparent placeholder layout ready to be replaced when papers or preprints are published.

### 4. Add a New Thought (`src/content/thoughts/`)

Create a new `.md` file in `src/content/thoughts/`, for example `src/content/thoughts/2026-11-my-note.md`:

```markdown
---
title: "My short reflection title"
date: 2026-11-20
---

Your short personal reflection goes here.
```

---

## Deploying to GitHub Pages (`github.io`)

### Option A: User Site (`https://<username>.github.io`)

1. Create a GitHub repository named `<your-username>.github.io`.
2. In `astro.config.mjs`, set:
   ```js
   site: 'https://<your-username>.github.io',
   base: '/',
   ```
3. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial blog setup"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
4. In your GitHub repository, go to **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**.
5. Every push to `main` automatically builds and deploys the site via `.github/workflows/deploy.yml`.

### Option B: Project Site (`https://<username>.github.io/<repo-name>`)

In `astro.config.mjs`, set both `site` and `base`:

```js
site: 'https://<your-username>.github.io',
base: '/<repo-name>',
```

All internal links automatically respect `base`.
