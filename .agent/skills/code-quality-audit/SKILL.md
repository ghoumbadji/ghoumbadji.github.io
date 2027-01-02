---
name: code-quality-audit
description: >-
  Use this skill automatically after implementing, modifying, or refactoring any
  code, styles, scripts, schemas, or components in georges-houmbadji-blog.
  Enforces Astro 5, TypeScript, Tailwind CSS v4, vanilla JS, and Python TTS
  best practices, and systematically detects and removes dead code, duplicated
  logic, unused CSS, and orphan assets before concluding.
---

# Code Quality & Dead-Code Audit

Run this audit automatically at the end of every feature, bug fix, or refactor touching `src/`, `scripts/`, `public/`, or `astro.config.mjs`, without waiting for the user to ask.

## 1. Stack-Specific Best Practices

### Astro 5 & Content Layer (`astro`, `@astrojs/mdx`, `@astrojs/check`)
- Keep page files (`src/pages/`) thin; share queries, sorting, pagination, audio resolution, reading time, and URL/date formatting through `src/utils/`.
- Every field in `src/content.config.ts` must be read somewhere in `src/`; remove dead schema fields immediately and keep docs in sync.
- Route every internal URL and `public/` asset through `withBase(...)`.
- Filter out external-only entries (`!entry.data.url`) inside `getStaticPaths()` so no orphan internal routes are generated.
- Keep all `<script is:inline>` blocks wrapped in an IIFE `(() => { ... })()`, null-safe, and idempotent (guard dynamic DOM injection or event binding against double execution).

### TypeScript 5.8
- Define explicit `interface Props` for every `.astro` component. Never leave unused props, redundant defaults that mask unused props, or `any` casts.
- Keep site metadata, navigation, and social links as single sources of truth in `src/data/site.ts` (avoid hardcoding duplicated links across pages/components).

### Tailwind CSS v4 & `src/styles/global.css`
- Use CSS design tokens (`--bg`, `--surface-subtle`, `--text-primary`, `--text-muted`, `--border`, `--border-strong`, `--accent`, `--accent-soft`, `--accent-border`, `--diagram-*`) rather than hardcoded hex colors so light and dark modes always stay coherent.
- Do not duplicate rules already enforced globally in `@layer base` (for example `cursor: pointer` on `button`, `a`, `summary`).
- Group shared CSS declarations across similar elements (for example `.copy-code-btn, .article-prose .article-prompt-copy`) instead of repeating identical property blocks.
- Keep `@tailwindcss/typography` overrides scoped cleanly under `.prose` / `.article-prose` and verify custom blocks (`.article-note`, `.article-prompt`, `.article-figure`) on both desktop and mobile widths.

### Audio Sync & Reading-Time Invariant (`AudioPlayer.astro`, `generate_audio.py`, `readingTime.ts`)
- Whenever introducing or changing custom HTML containers or heading levels in Markdown articles, verify that `scripts/generate_audio.py` (`extract_spoken_blocks`), `src/components/AudioPlayer.astro` (`collectSpokenBlocks` and `tokenizeBlockElement`), and `src/utils/readingTime.ts` (`stripMarkdown`) treat them identically.
- Keep `scripts/generate_audio.py` free of unused imports, dead regexes, or stale docstring examples.

## 2. Dead-Code, Duplication & Hygiene Checklist

Review `git diff` and the repository before concluding:

1. **Static tools first, repo-wide verification before edits**: Run `astro check` and automated static checks before manual inspection. Even when edits stay scoped to modified files, search the **entire repository** before extracting a new helper (to reuse existing utilities or configs) and before deleting any symbol, CSS token, or dependency.
2. **Zero dead code**: Delete unused imports, components, helper functions, props, `data-*` attributes, conditional branches, temporary preview pages, redundant utility classes, and leftover debug logs.
3. **Flag uncertain or future-facing hooks instead of deleting**: Preserve intentional extension points (such as KaTeX math support, documented `--diagram-*` tokens, optional content schema fields, or `Coming soon` placeholders) and list them explicitly in the summary for manual review.
4. **Zero duplicated logic**: Extract small shared helpers or components whenever the same logic, markup, or DOM setup appears in 2 or more places (do not over-abstract one-off code).
5. **Zero unused CSS**: Remove unreferenced CSS custom properties (`--*`) and custom classes from `src/styles/global.css`.
6. **Zero orphan assets**: Confirm every `.mp3`/`.json` in `public/audio/{blog,thoughts}/` matches an active content file in `src/content/{blog,thoughts}/`.
7. **Minimal meaningful comments**: Remove commented-out code and comments that only restate the code; keep comments strictly for non-obvious invariants or intentional silent `catch` blocks.
8. **Docs in sync**: Update `AGENTS.md`, `README.md`, or skills whenever schemas, scripts, tokens, or architecture change.

## 3. Automated Audit & Build Verification

Run this check from the repository root with Node 20 before reporting completion:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

python3 - << 'EOF'
import pathlib, re

root = pathlib.Path(".")
src_files = list(root.glob("src/**/*.*"))
src_text = "\n".join(p.read_text(errors="ignore") for p in src_files if p.is_file())

# 1. Orphan components, utils, layouts, and data modules
for folder in ("src/components", "src/utils", "src/data", "src/layouts"):
    for p in sorted((root / folder).glob("*.*")):
        if not p.is_file():
            continue
        stem = p.stem
        others = "\n".join(
            f.read_text(errors="ignore") for f in src_files if f.is_file() and f != p
        )
        assert stem in others, f"Potentially unused module: {p}"

# 2. Unused CSS custom properties in global.css
css = (root / "src/styles/global.css").read_text()
all_text = src_text + "\n" + "\n".join(
    p.read_text(errors="ignore") for p in root.glob("src/content/**/*.md")
)
defined_vars = set(re.findall(r"(--[a-z0-9-]+)\s*:", css))
for var in sorted(defined_vars):
    if var.startswith(("--tw-", "--shiki-", "--audio-", "--diagram-")):
        continue
    assert f"var({var})" in all_text, f"Unused CSS variable: {var}"

# 3. Orphan audio assets without matching content slug
for col in ("blog", "thoughts"):
    slugs = {p.stem for p in (root / "src/content" / col).glob("*.md*")}
    for audio in sorted((root / "public/audio" / col).glob("*.*")):
        assert audio.stem in slugs, f"Orphan audio asset: {audio}"

print("Static dead-code and orphan-asset audit passed.")
EOF

npm run build
(! grep -rnI '—' dist/)
(! grep -rnE '[‘’“”]' dist/blog/ dist/thoughts/)
```

Fix every issue reported before presenting the final summary. Do not run `git push` unless explicitly instructed by the user.
