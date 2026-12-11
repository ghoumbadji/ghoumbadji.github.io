# How to Add a New Blog Article

Adding a new article to the blog takes only a few minutes. Everything (the article page, collapsible left Table of Contents, reading time at 180 WPM excluding References, homepage listing, `/blog` search index, tag filters, sitemap, and RSS feed) updates automatically from a single Markdown file.

---

## Quick Checklist

1. Create a `.md` (or `.mdx`) file inside `src/content/blog/`.
2. Fill in the YAML frontmatter (`title`, `description`, `date`, `tags`).
3. Write your content using standard Markdown, LaTeX math, and code blocks.
4. Preview locally with `npm run dev` and verify with `npm run build`.
5. Commit and push to `main` to deploy automatically to GitHub Pages.

---

## Step 1: Create the Article File

Create a new file in `src/content/blog/` using lowercase kebab-case. The filename automatically becomes the URL slug:

```text
src/content/blog/late-interaction-retrieval.md
-> https://ghoumbadji.github.io/blog/late-interaction-retrieval/
```

Use `.md` for standard Markdown articles, or `.mdx` if you want to embed custom interactive Astro/HTML components inside an article.

---

## Step 2: Add the Frontmatter

Every article must start with a YAML frontmatter block validated by `src/content.config.ts`:

```markdown
---
title: "Late Interaction Retrieval Explained"
description: "A practical breakdown of ColBERT, MaxSim scoring, and indexing trade-offs compared to dense bi-encoders."
date: 2026-11-25
tags: ["search", "information-retrieval", "llms"]
math: true
draft: false
---
```

### Frontmatter Fields Reference

| Field | Required | Type | Description |
| :--- | :--- | :--- | :--- |
| `title` | Yes | `string` | Displayed as the `54px` article title and on blog cards. |
| `description` | Yes | `string` | Concise 1-2 sentence summary shown on cards, below the title, and in SEO/RSS metadata. |
| `date` | Yes | `YYYY-MM-DD` | Publication date used to sort articles (newest first). |
| `tags` | No | `string[]` | Lowercase keywords used by the `/blog` search & tag filter bar and displayed inside the article header. |
| `math` | No | `boolean` | Set to `true` when using LaTeX equations (defaults to `false`). |
| `draft` | No | `boolean` | Set to `true` to hide a work-in-progress article from production builds, listings, and RSS (defaults to `false`). |

---

## Step 3: Write the Content

### Headings, Numbering & Table of Contents

- Do **not** use `# H1` inside the Markdown body (`title` in frontmatter already renders the `54px` `<h1>`, and `description` renders as an italic subtitle).
- Use `##` (`32px`) for main sections and `###` (`22px`) for subsections (both styled in the site's blue accent `#1a5fb4` / `#6aa8ff`).
- Section numbers (`1.`, `1.1`, `1.2`, `2.`, ...) are generated **automatically** in both the article body and the collapsible left **Table of Contents** (bold level-1 headings, non-bold level-2 subheadings, underlined when selected/active).
- End every article with a `## References` section (automatically kept unnumbered and formatted as a clean academic bibliography).

### Math Equations (KaTeX)

Inline math uses single dollar signs `$...$`, and display equations use double dollar signs `$$...$$`:

```markdown
The MaxSim score between query tokens $Q$ and document tokens $D$ is:

$$
S(Q, D) = \sum_{i=1}^{|Q|} \max_{j=1}^{|D|} \langle q_i, d_j \rangle
$$
```

### Code Blocks

Use fenced code blocks with a language identifier (`python`, `sql`, `bash`, `json`, `ts`, etc.). Syntax highlighting (Shiki, light & dark) and a hover **Copy** button are added automatically:

````markdown
```python
def maxsim(q_embs, d_embs):
    return (q_embs @ d_embs.T).max(axis=1).sum()
```
````

### Images & Diagrams

1. Place image files inside `public/images/blog/` (for example, `public/images/blog/colbert-diagram.png`).
2. Reference them using an absolute path from `public/`:

```markdown
![ColBERT MaxSim architecture](/images/blog/colbert-diagram.png)
```

### Blockquotes & Tables

Standard Markdown blockquotes (`>`) and tables (`| col1 | col2 |`) are styled automatically, and wide tables scroll cleanly on mobile devices.

---

## Step 4: Generate Audio Narration (Optional)

To generate a neural TTS MP3 narration (automatically skipping code blocks, tables, display equations, and `## References`):

```bash
npm run audio -- --only late-interaction-retrieval
```

This creates `public/audio/blog/late-interaction-retrieval.mp3`, and the audio player appears automatically at the top of the article.

---

## Step 5: Preview Locally

Run the local development server from the project root:

```bash
npm run dev
```

Open `http://localhost:4321` in your browser and check:
- Your new article appears at the top of **Home** (`Latest from the blog`) and **Blog** (`/blog`).
- Searching by keywords or clicking your new tags on `/blog` finds the article.
- On the article page (`/blog/<your-slug>`), verify the left Table of Contents, math equations, code blocks, and both light and dark modes.

---

## Step 6: Verify & Publish

Before pushing, run the production check and static build:

```bash
npm run build
```

This validates your frontmatter schema, TypeScript types, and static output (`dist/`). Once it succeeds with `0 errors`, commit and push to `main`:

```bash
git add src/content/blog/late-interaction-retrieval.md
git commit -m "content(blog): add late interaction retrieval overview"
git push origin main
```

GitHub Actions (`.github/workflows/deploy.yml`) will automatically build and publish the updated site to your `github.io` URL within ~1-2 minutes.

---

## Quick Reference: Adding Other Content

- **Add a Thought**: Create a `.md` file in `src/content/thoughts/` with `title`, `date`, and optional `url` (for external links). Reading time is estimated at 200 WPM.
- **Update News**: Edit `NEWS_ITEMS` in `src/data/news.ts`.
- **Update Research / Selected Publications**: Edit `PUBLICATION_MOCKS` in `src/data/publications.ts`.
- **Update Talks**: Edit `TALK_MOCKS` in `src/data/talks.ts`.
