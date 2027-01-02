---
name: publish-thought
description: >-
  Use this skill when adding, formatting, or verifying a short personal note
  in src/content/thoughts/ for Georges Houmbadji's Astro blog. Strictly handles
  formatting and publishing mechanics (frontmatter schema with no tags,
  straight quotes, audio TTS, and build checks) without rewriting or drafting
  the author's prose.
---

# Publish Thought

Follow this workflow whenever adding, formatting, or verifying a personal note in `src/content/thoughts/`.

## 1. Authorship Boundary (Strict)

- **Format only, never rewrite**: Preserve the author's exact wording, tone, and paragraph structure verbatim. Never draft, expand, summarize, or rephrase the text unless the author explicitly asks in chat.
- Limit automatic normalization strictly to mechanical punctuation and formatting: straight ASCII quotes and apostrophes (`"` and `'`), no em dashes, and clean Markdown paragraphs.
- Contractions are permitted in thoughts for a natural personal tone, but each exact pair must remain consistent within a file (never mix `don't` with `do not`, `it's` with `it is`, `that's` with `that is`, etc.). Flag mixed pairs for the author instead of silently rewriting.

## 2. File Naming & Frontmatter

Create a lowercase kebab-case `.md` file in `src/content/thoughts/`:

```yaml
---
title: "Direct, Natural Title"
date: YYYY-MM-DD
draft: false
---
```

- Optional `url: "https://..."` may be set only if the thought links externally instead of rendering a local page.
- **Never add `tags`** (`src/content.config.ts` intentionally excludes tags from the `thoughts` schema).
- Never use `# H1` inside the Markdown body (`title` already renders the page `<h1>`).

## 3. Audio Narration & Build Verification

Generate or refresh neural TTS narration for local notes once the author confirms the text is final (skip if `url` is set). Whenever renaming a thought's slug, immediately remove the old `public/audio/thoughts/<old-slug>.{mp3,json}` files before regenerating so no orphan audio assets remain:

```bash
npm run audio -- --collection thoughts --only <slug> --force
```

Then run the Astro typecheck and static build with Node 20 (clearing `.astro/data-store.json` after edits or renames):

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

rm -f .astro/data-store.json
npm run build
(! grep -rnI '—' dist/)
(! grep -rnE '[‘’“”]' dist/thoughts/)
```

Confirm `astro check` reports `0 errors` and `0 warnings`, and that `/thoughts/<slug>/index.html` appears in the build output. Do not run `git push` unless explicitly asked by the user.
