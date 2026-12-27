# Georges Houmbadji (`ghoumbadji.github.io`)

A minimalist, static personal website, technical blog, and research archive for **Georges Houmbadji**, built with **Astro**, **TypeScript**, **Tailwind CSS**, and **Markdown/MDX**, deployed to **GitHub Pages** (`https://ghoumbadji.github.io/`).

## Features

- **Minimalist Research Aesthetic**: White background (`#ffffff`), cool gray hierarchy (`#222222`, `#666666`, `#f6f7f9`, `#eaeaea`), scientific blue accent (`#1a5fb4`), self-hosted `Ubuntu Sans` typography (`@fontsource-variable/ubuntu-sans`), and light/dark mode toggle.
- **About / Home (`/`)**: Horizontal identity header (rounded-square portrait, `AI Engineer @ Onepoint`, plain-text links `Email · LinkedIn · X · GitHub`) above the `About me` bio, sticky right **News** sidebar, and the 3 latest blog articles.
- **Blog (`/blog`)**:
  - Instant client-side **search bar** supporting combined **keyword + tag filtering** (with `/` shortcut and shareable `?q=...&tag=...` URLs).
  - Unified Lil'Log-style blog cards with reading time estimates (180 WPM for technical articles, excluding the References section).
  - Native **LaTeX math** rendering via KaTeX, **Shiki** syntax highlighting with copy buttons, collapsible sticky left **Table of Contents**, pre-generated **neural audio narration** (`AudioPlayer`), and RSS feed (`/rss.xml`).
- **Research (`/research`)**: Dedicated page for selected publications, preprints, and technical reports.
- **Talks (`/talks`)**: Dedicated page for technical talks, seminars, and presentations.
- **Thoughts (`/thoughts`)**: Clickable underlined personal reflections grouped by year (200 WPM reading time), opening dedicated pages (`/thoughts/[slug]`) or optional external links.
- **Automated Deployment**: GitHub Actions workflow (`.github/workflows/deploy.yml`) targeting GitHub Pages.

---

## Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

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

3. **Build for production** (runs TypeScript/Astro checks and static build):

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
│   ├── audio/                     # Pre-generated neural TTS MP3 narrations
│   ├── favicon.svg                # Site favicon
│   ├── images/profile.jpg         # Profile portrait
│   ├── robots.txt                 # Crawler & sitemap directives
│   └── .nojekyll                  # Disables legacy Jekyll processing
├── scripts/
│   └── generate_audio.py          # Neural TTS MP3 generator (edge-tts)
├── src/
│   ├── components/
│   │   ├── ArrowIcon.astro        # Crisp SVG directional arrow icons
│   │   ├── AudioPlayer.astro      # Minimalist audio narration player
│   │   ├── BackLink.astro         # Shared back-navigation link
│   │   ├── BlogCard.astro         # Unified blog article card
│   │   ├── EntryPager.astro       # Shared Previous / Next navigation
│   │   ├── Footer.astro           # Site footer
│   │   ├── Header.astro           # Navigation bar & theme toggle
│   │   ├── PageHeader.astro       # Unified 32px archive page header
│   │   └── PlaceholderSection.astro # Shared Coming Soon section (Research & Talks)
│   ├── content/
│   │   ├── blog/                  # Blog articles (.md / .mdx)
│   │   └── thoughts/              # Personal thoughts (.md / .mdx)
│   ├── data/
│   │   ├── news.ts                # Homepage News / Highlights entries
│   │   ├── publications.ts        # Selected publications entries
│   │   ├── site.ts                # Site metadata, nav items & social URLs
│   │   └── talks.ts               # Selected talks entries
│   ├── layouts/
│   │   ├── BaseLayout.astro       # Global shell, theme toggle & metadata
│   │   └── BlogLayout.astro       # Article layout (left TOC, KaTeX, code copy)
│   ├── pages/
│   │   ├── index.astro            # Home page (profile, About me, News sidebar & 3 latest articles)
│   │   ├── blog/
│   │   │   ├── index.astro        # Blog archive with keyword & tag search
│   │   │   └── [slug].astro       # Individual blog article route
│   │   ├── research.astro         # Research / Selected Publications page
│   │   ├── talks.astro            # Talks / Selected Talks page
│   │   ├── thoughts/
│   │   │   ├── index.astro        # Thoughts archive grouped by year
│   │   │   └── [slug].astro       # Individual thought route
│   │   ├── rss.xml.ts             # RSS feed endpoint
│   │   └── 404.astro              # Custom 404 page
│   ├── styles/
│   │   └── global.css             # Theme tokens, typography & article prose styles
│   ├── utils/
│   │   ├── audio.ts               # Build-time audio file resolver
│   │   ├── content.ts             # Published collection queries & pagination helpers
│   │   ├── readingTime.ts         # Markdown stripping & reading time estimator
│   │   └── url.ts                 # Base path & date formatting helpers
│   └── content.config.ts          # Zod schemas for blog & thoughts
├── Add_a_blog_post.md             # Guide for publishing new blog articles
├── AGENTS.md                      # Repository guidelines & commit conventions
├── deploy.md                      # Step-by-step GitHub Pages deployment guide
├── astro.config.mjs               # Astro, KaTeX, Shiki, and site URL config
└── package.json
```

---

## Managing Content

- **Add a blog article**: Follow [Add_a_blog_post.md](./Add_a_blog_post.md) and drop a `.md` / `.mdx` file into `src/content/blog/`.
- **Add a thought**: Drop a `.md` file (`title`, `date`, optional `url` or `draft`) into `src/content/thoughts/`.
- **Update News**: Edit `src/data/news.ts`.
- **Update publications**: Edit `src/data/publications.ts`.
- **Update talks**: Edit `src/data/talks.ts`.
- **Update profile & links**: Edit `src/pages/index.astro` and `src/data/site.ts`.
- **Deploy**: Follow [deploy.md](./deploy.md). Every push to `main` builds and deploys automatically via `.github/workflows/deploy.yml`.
