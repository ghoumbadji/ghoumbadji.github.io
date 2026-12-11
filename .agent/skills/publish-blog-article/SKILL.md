---
name: publish-blog-article
description: >-
  Use this skill when drafting, editing, translating, or auditing a technical
  blog article in src/content/blog/ for Georges Houmbadji's Astro blog. Enforces
  schema compliance, live citation verification, clean KaTeX/Markdown formatting,
  sober researcher prose, and production build checks.
---

# Publish Blog Article

Follow this workflow whenever creating or reviewing a technical article in `src/content/blog/`.

## 1. File Naming & Frontmatter

Create a lowercase kebab-case `.md` (or `.mdx`) file in `src/content/blog/`:

```yaml
---
title: "Clear, Specific Article Title"
description: "Concise 1-2 sentence summary shown on cards and below the article title."
date: YYYY-MM-DD
tags: ["lowercase-tag-1", "lowercase-tag-2"]
math: true
draft: false
---
```

- Validate against `src/content.config.ts` (`title`, `description`, `date` required; `tags`, `math`, `draft` optional).
- Never use `# H1` inside the Markdown body (`title` renders the `54px` `<h1>`).

## 2. Structure & Writing Standards

- Organize the body into 2 to 4 main sections (`##`, automatically numbered `1.`, `2.`, ...) with focused subsections (`###`, automatically numbered `1.1`, `1.2`, ...).
- End every article with `## References` (automatically kept unnumbered).
- Write in natural, clear, researcher-grade English:
  - **No em dashes** (`—` or `&mdash;`). Use commas, colons, parentheses, or shorter sentences.
  - Explain acronyms (`ANN`, `AST`, `MRR`, `NDCG@k`) and mathematical symbols right where they are introduced.
  - Never invent benchmark numbers, percentages, or latency claims. Only cite metrics explicitly verified from primary papers or real measurements.
- Use clean LaTeX/KaTeX notation (`$...$` inline, `$$...$$` display, `\operatorname{...}` for multi-letter math operators) and language-tagged fenced code blocks.

## 3. Citation & Reference Verification (Mandatory)

1. Verify every arXiv ID, DOI, paper title, author list, and reported metric against primary sources (via arXiv API `https://export.arxiv.org/api/query?id_list=...` or web search) before finalizing.
2. Enforce a strict 1-to-1 match between inline links in the article body and numbered entries in `## References` (no uncited orphan references and no unreferenced inline papers).

## 4. Audio Narration & Verification

Generate or refresh the neural TTS MP3 narration for the article (requires network access for `edge-tts`):

```bash
npm run audio -- --only <slug>
```

Then run the citation consistency check and production Astro build with Node 20:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

python3 - << 'EOF'
import glob, re

for path in sorted(glob.glob("src/content/blog/*.md")):
    text = open(path).read()
    body, refs = text.split("## References")
    body_urls = set(re.findall(r'https?://[^\s)]+', body))
    ref_urls = set(re.findall(r'https?://[^\s)]+', refs))
    assert body_urls == ref_urls, f"Citation mismatch in {path}: body_only={body_urls-ref_urls}, refs_only={ref_urls-body_urls}"
print("Citations 1-to-1 verified.")
EOF

npm run build
(! grep -rn "katex-error" dist/blog/)
(! grep -rnE '\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\)' dist/blog/*/index.html)
(! grep -rn '—' dist/)
```

Confirm `astro check` reports `0 errors` and `0 warnings`. Do not run `git push` unless explicitly asked by the user.
