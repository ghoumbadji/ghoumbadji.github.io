# georges.houmbadji Blog Guidelines

## Environment & Build Verification
- **Active repository**: `~/.gemini/antigravity/scratch/georges-houmbadji-blog` (do not run Git commands in duplicate copies outside this directory).
- **Node version**: Default shell `node` (`v18.19.1`) is unsupported by Astro 5. Always prepend Node 20 before running Astro commands:
  `export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"`
- **Mandatory check**: Clear stale content caches (`rm -f .astro/data-store.json`) after editing or renaming content files, run `npm run build` (`astro check && astro build`), and verify `0 errors`, `0 warnings`, zero em dashes in `dist/`, and zero curly quotes (`[‘’“”]`) in `dist/blog/` and `dist/thoughts/` before finishing any edit. Keep `smartypants: false` and `rehypeExternalLinks` in `astro.config.mjs` (auto-adds `target="_blank" rel="noopener noreferrer"` to external Markdown links while keeping internal `#ref-*` citations in-tab).
- **GitHub Pages CI**: Keep `.github/workflows/deploy.yml` on Node 24-native actions (`actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`).

## Design & Typography Invariants
- **Palette (scientific blue & cool gray, zero orange)**:
  - Light: `--bg: #ffffff`, `--surface-subtle: #f6f7f9`, `--text-primary: #222222`, `--text-muted: #666666`, `--border: #eaeaea`, `--accent: #1a5fb4` (`--accent-hover: #144b90`).
  - Dark: `--bg: #161616`, `--surface-subtle: #1f1f1f`, `--text-primary: #e6e6e6`, `--text-muted: #999999`, `--border: #2a2a2a`, `--accent: #6aa8ff`.
- **Single font family**: Use self-hosted `'Ubuntu Sans Variable'` (`@fontsource-variable/ubuntu-sans`, falling back to `'Ubuntu Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`) for all UI, navigation, metadata, and tags. Reserve monospace strictly for `<code>`, `<pre>`, and `<kbd>`.
- **Unified `1120px` width**: `Header.astro`, `Footer.astro`, and `BaseLayout.astro` must all stay locked to `max-w-[1120px]` so the navbar never resizes across routes and all content aligns flush with `gh.`.
- **Uniform archive headings**: Top-level pages (`Blog`, `Research`, `Talks`, `Thoughts`) use `PageHeader.astro` (`32px`, `font-medium`).
- **Visual restraint (no AI-template chrome)**: Avoid thick vertical accent stripes, decorative badges, or redundant uppercase headers on cards and callouts. Use quiet neutral borders (`rgba(0, 0, 0, 0.28)` / `border-black/25` in light mode, subtle white opacity in dark mode), flat `--accent-soft` callouts (`.article-note`), neutral-ink underlined prose links (`.prose a` turning `--accent` only on hover), and borderless inline SVG diagrams using `--diagram-blue`, `--diagram-warm`, and `--diagram-green` (`.agent/skills/editorial-svg-diagrams/SKILL.md`).
- **Straight ASCII punctuation**: Always write straight ASCII quotes (`"`, `'`) in content files and never introduce em dashes.
- **Editorial & register conventions**:
  - **Blog articles (`src/content/blog/`)**: Use formal uncontracted English (`do not`, `cannot`, `I have`, `Let us`), closed technical compounds (`frontend`, `backend`), official brand casing (`Jira`, `GitHub`, `GitLab`), *sentence case* for H2/H3/H4 headings, and uniform *Title Case without trailing colons* for `.article-prompt-heading` subheadings. Reserve straight quotes (`"..."`) for literal quoted phrases, *italics* for introduced terms or skill names, and **bold** for structural highlights.
  - **Thoughts (`src/content/thoughts/`)**: Contractions are permitted for a direct personal tone, provided each exact pair stays consistent within a file (never mix `don't` with `do not`, `it's` with `it is`, `that's` with `that is`, etc.).

## Information Architecture & Component Contracts
- **Navigation**: Minimal monogram `gh.` (blue dot `.`) in top-left, nav items `About` (`/`), `Blog` (`/blog`), `Research` (`/research`), `Talks` (`/talks`), `Thoughts` (`/thoughts`). Keep header clean with no social icon SVGs.
- **Home (`/`)**: Two-column desktop layout (`minmax(0, 1fr) 260px`) with a horizontal identity header (rounded-square portrait alongside bold full name `<h1>`, `AI Engineer @ Onepoint`, and inline `Email · LinkedIn · GitHub` links) above the full-column `About me` bio, sticky right `News` sidebar (`src/data/news.ts`), and `Latest from the blog` (3 most recent `BlogCard` items without tags displayed on cards).
- **Blog (`/blog`, `src/content/blog/`)**:
  - Archive: top keyword + tag filter bar using `BlogCard.astro` and `getPublishedBlogEntries()`.
  - Article (`BlogLayout.astro`): `54px` title, `19px` italic subtitle, `32px` numbered H2 (`1.`, `2.`) and `22px` numbered H3 (`1.1`, `1.2`) both colored with `var(--accent)`, `16px` body, collapsible `13px` all-dark left `Table of Contents` (bold L1, normal L2, underlined when active), and unnumbered `## References`.
- **Research (`/research`, `src/data/publications.ts`) & Talks (`/talks`, `src/data/talks.ts`)**: Share `PlaceholderSection.astro` with transparent `Coming soon` placeholders until real papers, preprints, or talks are published.
- **Thoughts (`/thoughts`, `src/content/thoughts/`)**: Grouped by year with underlined clickable links only and zero tags.
- **Shared utilities**: Use `src/utils/content.ts` (`getPublishedBlogEntries`, `getPublishedThoughts`, `getAdjacentEntries`), `src/utils/audio.ts` (`getAudioAsset`), `src/utils/readingTime.ts` (180 WPM default for blog excluding `## References`, 200 WPM for thoughts), `src/components/ArrowIcon.astro`, `src/components/AudioPlayer.astro`, `src/components/BackLink.astro`, `src/components/EntryPager.astro`, `src/components/PageHeader.astro`, and `src/components/PlaceholderSection.astro` instead of duplicating logic across pages.
- **Authorship boundary (strict)**: Never rewrite, rephrase, expand, summarize, or draft the author's prose (articles, thoughts, bio) unless explicitly requested in chat. Routine edits and skills act strictly on formatting, structure, links, diagrams, code, and build checks.
- **Citations & links**: Place documentation/tool/concept links inline directly on the term. Place factual sources, statistics, and background articles in `## References` (`<ol class="references-list">`, `id="ref-1"`, ...) referenced inline via `<sup><a href="#ref-n" class="cite-ref">[n]</a></sup>`. Always verify newly added external URLs return HTTP `200` live before finishing.
- **Audio narration**: Pre-generated neural TTS MP3s and word-level timing JSONs live in `public/audio/{blog,thoughts}/<slug>.{mp3,json}` via `npm run audio` (`scripts/generate_audio.py`, using local gitignored `.venv-tts/`). `AudioPlayer.astro` renders automatically whenever an MP3 exists, with 60fps word-by-word highlighting and click-any-word-to-jump while playing when `.json` word timings are present. During iterative content edits, do not regenerate audio after every turn; wait until the author confirms text changes are final.

## Code Hygiene & Quality
- **Zero dead code**: Whenever removing or changing a feature, clean up any orphaned imports, props, helper functions, conditional branches, `data-*` attributes, CSS classes, or static assets in the same edit.
- **No duplicated logic**: Reuse shared components and utilities (`src/components/`, `src/utils/`, `src/data/`). Factor out a small helper whenever the same logic or DOM pattern is repeated across two or more places, without introducing premature abstractions for one-off code.
- **Minimal comments**: Never leave commented-out code or comments that merely narrate what the code already says. Reserve comments strictly for non-obvious invariants, edge cases, or intentional silent `catch` blocks.
- **Single source of truth**: Keep shared values (site identity, URLs, navigation, content helpers) centralized in `src/data/` and `src/utils/`, and keep `README.md`, `AGENTS.md`, and skills in sync whenever schemas, scripts, or behavior change.
- **Continuous cleanup**: After any code, CSS, script, or schema change, automatically follow `.agent/skills/code-quality-audit/SKILL.md` to verify stack best practices and eliminate dead code, duplication, unused CSS, or orphan assets before concluding.

## Git & Commit Conventions
- **Format**: Follow Conventional Commits: `<type>(<scope>): <subject>` (scope is optional when a change spans the whole site).
- **Allowed types**:
  - `feat`: new page, section, or user-facing feature.
  - `fix`: bug fix, layout regression, broken link, or factual/citation correction.
  - `content`: adding, editing, or removing blog articles, thoughts, news, publications, or talks.
  - `style`: visual or CSS-only refinements (colors, spacing, typography) with no behavior change.
  - `refactor`: code cleanup, deduplication, or restructuring without changing user-facing behavior.
  - `docs`: documentation updates (`README.md`, `deploy.md`, `AGENTS.md`, skills).
  - `ci` / `chore`: GitHub Actions workflows, dependencies, `.gitignore`, or tooling configuration.
- **Recommended scopes**: `home`, `blog`, `research`, `talks`, `thoughts`, `news`, `nav`, `ui`, `deps`.
- **Subject rules**:
  - Write in English using the imperative present tense (`add`, `fix`, `update`, `remove`, not `added` or `updating`).
  - Start the subject in lowercase after `: `, keep it under 72 characters, and do not end with a period.
  - When needed, add a blank line followed by a short body explaining *why* the change was made (not a file-by-file list).
- **Commit hygiene & safety**:
  - Before every `git commit` or `git push`, automatically run `.agent/skills/pre-commit-review/SKILL.md` to audit modified content, diagrams, audio sync, links, and code, and notify the author of any `P0` / `P1` / `P2` findings before committing.
  - Prefer small, atomic commits (for example, keep a new blog article separate from a layout refactor).
  - Run `npm run build` (`astro check && astro build`) before committing to ensure `dist/` builds cleanly with `0 errors` and `0 warnings`.
  - Never commit generated or local-only files (`dist/`, `.astro/`, `node_modules/`, `__pycache__/`).
  - Never run `git push`, `git reset --hard`, or `--force` unless explicitly instructed by the user.
- **Examples**:
  - `content(blog): add multi-vector search overview article`
  - `feat(talks): add Talks page and navigation tab`
  - `fix(home): prevent role subtitle from wrapping under portrait`
  - `refactor(ui): extract shared BackLink and ArrowIcon components`
  - `docs: update README and blog publishing guide`
