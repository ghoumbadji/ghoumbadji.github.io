---
name: publish-blog-article
description: >-
  Use this skill when formatting, integrating, or verifying a technical blog
  article in src/content/blog/ for Georges Houmbadji's Astro blog. Strictly
  handles formatting and publishing mechanics (frontmatter schema, Markdown,
  straight quotes, citations, audio TTS, and build checks) without rewriting
  or drafting the author's prose.
---

# Publish Blog Article

Follow this workflow whenever adding, formatting, or verifying a technical article in `src/content/blog/`.

## 1. Authorship Boundary (Strict)

- **Format only, never rewrite**: Keep the author's wording, structure, and ideas verbatim. Do not draft paragraphs, rephrase sentences, or add commentary unless the author explicitly asks in chat to rephrase a specific passage.
- Limit automatic text-level normalization strictly to mechanical formatting: straight ASCII quotes and apostrophes (`"` and `'`), no em dashes, valid Markdown links, and valid HTML blocks.

## 2. File Naming & Frontmatter

Create a lowercase kebab-case `.md` (or `.mdx`) file in `src/content/blog/`:

```yaml
---
title: "Clear, Specific Article Title"
description: "Concise 1-2 sentence summary shown on cards and below the article title."
date: YYYY-MM-DD
tags: ["lowercase-tag-1", "lowercase-tag-2"]
draft: false
---
```

- Validate against `src/content.config.ts` (`title`, `description`, `date` required; `tags`, `draft` optional).
- Never use `# H1` inside the Markdown body (`title` renders the `54px` `<h1>`).

## 3. Formatting & Structural Conventions

- Main sections use `##` (automatically numbered `1.`, `2.`, ...) and subsections use `###` (`1.1`, `1.2`, ...) and `####` (`1.1.1`, `1.1.2`, ...), all written in *sentence case*.
- Keep blog prose in formal uncontracted English (`do not`, `cannot`, `I have`, `Let us`), using closed technical compounds (`frontend`, `backend`) and official brand casing (`Jira`, `GitHub`, `GitLab`).
- Optional pre-reading callout uses `<aside class="article-note">` (zero blank lines inside so CommonMark keeps it intact, kept outside numbering and Table of Contents).
- Prompts use `<figure class="article-prompt">` with `.article-prompt-body` and `.article-prompt-heading` in uniform *Title Case without trailing colons* (automatically gets a Markdown `Copy` button from `BlogLayout.astro` supporting nested `<ol>`/`<ul>` lists without polluting headings or audio sync).
- Diagrams use `<figure class="article-figure">` following `.agent/skills/editorial-svg-diagrams/SKILL.md`.
- Inline links (tools, docs, concepts) go directly on the term (`rehypeExternalLinks` automatically adds `target="_blank" rel="noopener noreferrer"` to external Markdown links). Factual sources, statistics, and background articles go in `## References` as `<ol class="references-list">` (`id="ref-1"`, ..., with explicit `target="_blank" rel="noopener noreferrer"` on raw HTML `<a>` tags) linked from inline superscripts `<sup><a href="#ref-1" class="cite-ref">[1]</a></sup>`.
- Verify every newly added external URL returns HTTP `200` (for example with `curl -sSL -o /dev/null -w "%{http_code} %{url_effective}\n" <url>`) and confirm every `[n]` superscript matches its `#ref-n` entry 1-to-1.

## 4. Audio Narration & Build Verification

Only regenerate neural TTS audio once the author confirms text edits are finished (requires network access for `edge-tts`). Before regenerating, run a dry-run (`npm run audio -- --only <slug> --dry-run`) and verify the parsed block count matches the rendered DOM blocks in `AudioPlayer.astro` (especially when the article uses `<aside class="article-note">`, `<figure>`, or `<sup>` citations):

```bash
npm run audio -- --only <slug> --force
```

Run the production Astro check and build with Node 20, clearing `.astro/data-store.json` first and verifying 1-to-1 DOM-to-JSON audio block parity:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

rm -f .astro/data-store.json
npm run build
(! grep -rn "katex-error" dist/blog/)
(! grep -rnI '—' dist/)
(! grep -rnE '[‘’“”]' dist/blog/)
```

Confirm `astro check` reports `0 errors` and `0 warnings`. Do not run `git push` unless explicitly asked by the user.
