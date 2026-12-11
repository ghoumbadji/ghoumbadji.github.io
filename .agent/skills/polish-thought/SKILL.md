---
name: polish-thought
description: >-
  Use this skill when drafting, translating, or polishing a short personal note
  in src/content/thoughts/ for Georges Houmbadji's blog. Preserves the author's
  voice, enforces Thoughts frontmatter conventions (no tags), adds concrete
  structure without turning the note into a long article, and verifies the build.
---

# Polish Thought

Follow this workflow whenever creating or refining a personal reflection in `src/content/thoughts/`.

## 1. File Naming & Frontmatter

Create a lowercase kebab-case `.md` file in `src/content/thoughts/`:

```yaml
---
title: "Direct, Natural Title"
date: YYYY-MM-DD
draft: false
---
```

- Optional `url: "https://..."` may be set only if the thought should link externally instead of rendering a local page.
- **Never add `tags`** to thoughts (the `thoughts` collection schema in `src/content.config.ts` intentionally excludes tags).

## 2. Editorial & Voice Guidelines

- Keep the author's original perspective and core thesis intact; do not invent personal anecdotes or over-dramatize.
- Write in natural, concise English (typically 3 to 6 short paragraphs, ~250 to 500 words, readable in 1 to 3 minutes at 200 WPM).
- Structure the note clearly (hook or observation, 1 to 2 concrete examples or counter-examples, concise takeaway) without turning it into a full technical blog post with heavy headings or bibliographies.
- **No em dashes** (`—` or `&mdash;`) anywhere in the title or body.
- Avoid generic AI transitions ("In today's fast-paced world", "Ultimately, it's not just X, it's Y").

## 3. Audio Narration & Verification

Generate or refresh the neural TTS MP3 narration for local notes (skip if the thought uses an external `url`):

```bash
npm run audio -- --collection thoughts --only <slug>
```

Then run the Astro typecheck and static build with Node 20:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

npm run build
(! grep -rn '—' dist/)
```

Confirm `astro check` reports `0 errors` and `0 warnings`, and that the new `/thoughts/<slug>/index.html` route appears in the build output. Do not run `git push` unless explicitly asked by the user.
