# How to Add a New Blog Post

Adding a new post to this blog takes only a few minutes. Everything (the post page, left Table of Contents, reading time, homepage listing, `/posts` search index, tag filters, sitemap, and RSS feed) updates automatically from a single Markdown file.

---

## Quick Checklist

1. Create a `.md` (or `.mdx`) file inside `src/content/posts/`.
2. Fill in the YAML frontmatter (`title`, `description`, `date`, `tags`).
3. Write your content using standard Markdown, LaTeX math, and code blocks.
4. Preview locally with `npm run dev` and verify with `npm run build`.
5. Commit and push to `main` to deploy automatically to GitHub Pages.

---

## Step 1: Create the Post File

Create a new file in `src/content/posts/` using lowercase kebab-case. The filename automatically becomes the URL slug:

```text
src/content/posts/late-interaction-retrieval.md
-> https://ghoumbadji.github.io/posts/late-interaction-retrieval/
```

Use `.md` for standard Markdown posts, or `.mdx` if you want to embed custom interactive Astro/HTML components inside an article.

---

## Step 2: Add the Frontmatter

Every post must start with a YAML frontmatter block validated by `src/content.config.ts`:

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
| `title` | Yes | `string` | Displayed as the `54px` article title and on post cards. |
| `description` | Yes | `string` | Concise 1-2 sentence summary shown on cards, below the title, and in SEO/RSS metadata. |
| `date` | Yes | `YYYY-MM-DD` | Publication date used to sort posts (newest first). |
| `updatedDate` | No | `YYYY-MM-DD` | Optional last-updated date shown in the article metadata bar. |
| `tags` | No | `string[]` | Lowercase keywords used by the `/posts` search & tag filter bar and displayed inside the post header. |
| `math` | No | `boolean` | Set to `true` when using LaTeX equations (defaults to `false`). |
| `draft` | No | `boolean` | Set to `true` to hide a work-in-progress post from production builds, listings, and RSS (defaults to `false`). |

---

## Step 3: Write the Content

### Headings, Numbering & Table of Contents

- Do **not** use `# H1` inside the Markdown body (`title` in frontmatter already renders the `54px` `<h1>`, and `description` renders as an italic subtitle).
- Use `##` (`32px`, vermilion accent) for main sections and `###` (`22px`, blue accent) for subsections.
- Section numbers (`1.`, `1.1`, `1.2`, `2.`, ...) are generated **automatically** in both the article body and the collapsible left **Table of Contents** (bold level-1 headings, non-bold level-2 subheadings, underlined when selected/active).
- End every post with a `## References` section (automatically kept unnumbered and formatted as a clean academic bibliography).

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

1. Place image files inside `public/images/posts/` (for example, `public/images/posts/colbert-diagram.png`).
2. Reference them using an absolute path from `public/`:

```markdown
![ColBERT MaxSim architecture](/images/posts/colbert-diagram.png)
```

### Blockquotes & Tables

Standard Markdown blockquotes (`>`) and tables (`| col1 | col2 |`) are styled automatically, and wide tables scroll cleanly on mobile devices.

---

## Step 4: Preview Locally

Run the local development server from the project root:

```bash
npm run dev
```

Open `http://localhost:4321` in your browser and check:
- Your new post appears at the top of **Home** (`Latest posts`) and **Posts**.
- Searching by keywords or clicking your new tags on `/posts` finds the article.
- On the article page (`/posts/<your-slug>`), verify the left Table of Contents, math equations, code blocks, and both light and dark modes.

---

## Step 5: Verify & Publish

Before pushing, run the production check and static build:

```bash
npm run build
```

This validates your frontmatter schema, TypeScript types, and static output (`dist/`). Once it succeeds with `0 errors`, commit and push to `main`:

```bash
git add src/content/posts/late-interaction-retrieval.md
git commit -m "Add post: Late Interaction Retrieval Explained"
git push origin main
```

GitHub Actions (`.github/workflows/deploy.yml`) will automatically build and publish the updated site to your `github.io` URL within ~1-2 minutes.

---

## Quick Reference: Adding Other Content

- **Add a Thought**: Create a `.md` file in `src/content/thoughts/` with `title`, `date`, and optional `url` (for external links).
- **Add a Project or Real Project Image**: Edit `OPEN_SOURCE_PROJECTS` or `INDUSTRY_PROJECTS` in `src/data/projects.ts`. To replace the unified typographic cover with a real screenshot or diagram, drop a `16:10` image (`.png`, `.webp`, or `.jpg`) into `public/images/projects/` and set `image: '/images/projects/your-image.png'`.
