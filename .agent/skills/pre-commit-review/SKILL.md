---
name: pre-commit-review
description: >-
  Use this skill automatically before every git commit or git push in
  georges-houmbadji-blog, or whenever the author asks for a pre-publication
  check. Audits modified content, diagrams, audio sync, links, and code for
  spelling, grammar, terminology inconsistencies, and formatting errors, then
  notifies the author grouped by priority (P0 Blocker, P1 High, P2 Minor)
  before committing or pushing. Never rewrites prose silently.
---

# Pre-Commit Editorial & Technical Review

Run this skill **before every `git commit` or `git push`** so nothing is ever committed or pushed blindly.

## 1. Strict Operating Rules

- **Audit and notify first, never auto-rewrite prose**: Never silently edit the author's wording, tone, or ideas. Report every finding with exact file paths and line numbers, grouped by priority (`P0`, `P1`, `P2`), and wait for the author's confirmation on which editorial items to fix before committing.
- **Stop on P0 blockers**: Never create a commit or push while any `P0` issue remains unresolved.
- **Scope**: Inspect all modified/untracked files from `git status` and `git diff`, plus full-site build checks on `dist/`.

## 2. Priority Levels & Checklist

### P0: Blocker (Must fix before commit or push)
1. **Build & typecheck**: `npm run build` (`astro check && astro build`) must pass with `0 errors` and `0 warnings`.
2. **Broken links, anchors, or assets**:
   - Zero broken internal links (`href`), broken local assets (`src`), or broken fragment anchors (`#ref-n`, `#heading-id`).
   - Every external link (`http://` / `https://`) must have `target="_blank"` and `rel="noopener noreferrer"`.
   - Every newly added or modified external URL must be verified live (HTTP `200`).
3. **Broken inline SVGs**: Every `<figure class="article-figure">` SVG must parse cleanly as XML, have a unique `<marker id="...">` within the page, and contain zero CommonMark-escaped tags (`&#x3C;rect`, `&#x3C;path`, `&#x3C;svg`).
4. **Audio sync & staleness**:
   - If any file in `src/content/blog/` or `src/content/thoughts/` was added, renamed, or had its spoken text edited, its corresponding `public/audio/{blog,thoughts}/<slug>.{mp3,json}` must be regenerated (or flagged as stale before commit).
   - Zero orphan audio files without a matching content slug.
   - Exact 1-to-1 block count and block-kind match between `public/audio/.../<slug>.json` and the rendered HTML DOM (`AudioPlayer.astro`).
5. **Hard formatting & repo hygiene**:
   - Zero em dashes (`—` or `&mdash;`) anywhere in `dist/`.
   - Zero curly quotes (`‘`, `’`, `“`, `”`) in `dist/blog/` and `dist/thoughts/`.
   - Zero generated/local files (`dist/`, `.astro/`, `.venv-tts/`, `__pycache__/`) or secrets staged for commit.

### P1: High (Editorial errors & inconsistencies, should fix before publishing)
1. **Spelling, typos & grammar**:
   - Misspellings, repeated words (`the the`), stray double spaces.
   - Clear grammatical errors (for example `people that` instead of `people who`, subject-verb mismatch, singular/plural mismatch such as `phases` vs. `this phase`).
2. **Register & contraction consistency**:
   - **Blog articles (`src/content/blog/`)**: Strictly uncontracted scientific English (`do not`, `cannot`, `I have`, `Let us`, zero contractions).
   - **Thoughts (`src/content/thoughts/`)**: Contractions are allowed for a personal tone, but must be consistent per exact pair inside each file (never mix `don't` with `do not`, `it's` with `it is`, `that's` with `that is`, `let's` with `let us`, etc.).
3. **Terminology, casing & structural consistency**:
   - Standard closed compounds in technical prose (`frontend` / `backend`, not `front-end` / `back-end`).
   - Consistent brand and tool casing (`Jira`, `GitHub`, `GitLab`, `AGENTS.md`, `Antigravity`).
   - Consistent heading casing (*sentence case* across H2/H3/H4 and matching diagram card labels; uniform subheading style across `.article-prompt-heading` cards).
   - Alignment between table criterion labels, descriptions, and follow-up commentary.
4. **Citations & diagram-to-text consistency**:
   - Inline citations `[1]..[n]` appear in strict ascending order and map 1-to-1 to `#ref-1..#ref-n`.
   - Sequential figure numbering (`Figure 1`, `Figure 2`, ...).
   - Every label inside a diagram matches concepts already introduced in that section (no unexplained shorthand or tool-specific terms where the section is tool-agnostic).

### P2: Minor (Optional polish, author's decision)
1. Subtle wording repetition, slight phrasing ambiguity, or stylistic polish opportunities (flagged only, never altered without explicit instruction).
2. Consistency between page `<meta description>` and visible `<PageHeader>` subtitle.
3. Frontmatter `date` sanity check (flag if an older date remains on a newly drafted or substantially revised article).
4. Repository documentation sync (`AGENTS.md`, `README.md`, skills) when architecture, scripts, or routes changed.

## 3. Automated Pre-Commit Audit Script

Run this check from the repository root with Node 20 before presenting the report:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

rm -f .astro/data-store.json
npm run build

python3 - << 'EOF'
import json, pathlib, re, subprocess, xml.etree.ElementTree as ET
from html.parser import HTMLParser

root = pathlib.Path(".")
dist = root / "dist"
p0, p1 = [], []

# 1. HTML link, anchor, external attr, SVG, and punctuation audit
class HtmlAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.a_tags, self.srcs = set(), [], []
    def handle_starttag(self, tag, attrs):
        ad = dict(attrs)
        if "id" in ad: self.ids.add(ad["id"])
        if tag == "a" and "href" in ad: self.a_tags.append(ad)
        if "src" in ad: self.srcs.append(ad["src"])

for hf in sorted(dist.rglob("*.html")):
    raw = hf.read_text(encoding="utf-8")
    rel = str(hf.relative_to(dist))
    aud = HtmlAudit()
    aud.feed(raw)
    for a in aud.a_tags:
        href = a.get("href", "")
        if href.startswith(("http://", "https://")):
            if a.get("target") != "_blank" or "noopener" not in a.get("rel", ""):
                p0.append(f"[{rel}] External link missing target=_blank/noopener: {href}")
        elif href.startswith("#"):
            if href[1:] and href[1:] not in aud.ids:
                p0.append(f"[{rel}] Broken fragment anchor: {href}")
        elif href.startswith("/"):
            p = href.split("?")[0].split("#")[0].lstrip("/")
            if not ((dist / p).is_file() or (dist / p / "index.html").is_file()):
                p0.append(f"[{rel}] Broken internal href: {href}")
    for src in aud.srcs:
        if src.startswith("/") and not (dist / src.lstrip("/")).is_file():
            p0.append(f"[{rel}] Broken internal src: {src}")
    if "—" in raw or "&mdash;" in raw:
        p0.append(f"[{rel}] Em dash found in built HTML")
    if rel.startswith(("blog/", "thoughts/")) and any(c in raw for c in "‘’“”"):
        p0.append(f"[{rel}] Curly quote found in built content HTML")
    if any(tok in raw for tok in ("&#x3C;rect", "&#x3C;path", "&#x3C;svg")):
        p0.append(f"[{rel}] Broken CommonMark SVG escape found")
    mids = []
    for svg in re.findall(r'<figure class="article-figure">\s*(<svg.*?</svg>)', raw, re.S):
        try:
            tree = ET.fromstring(svg)
            for m in tree.iter("marker"):
                mid = m.attrib.get("id")
                if mid in mids:
                    p0.append(f"[{rel}] Duplicate SVG marker id: {mid}")
                mids.append(mid)
        except ET.ParseError as exc:
            p0.append(f"[{rel}] Invalid SVG XML: {exc}")

# 2. Orphan audio assets & audio freshness against git status
changed = subprocess.check_output(["git", "status", "--porcelain"], text=True).splitlines()
changed_paths = {line[3:].split(" -> ")[-1].strip() for line in changed if line.strip()}
for col in ("blog", "thoughts"):
    slugs = {p.stem for p in (root / "src/content" / col).glob("*.md*")}
    for audio in sorted((root / "public/audio" / col).glob("*.*")):
        if audio.stem not in slugs:
            p0.append(f"Orphan audio asset: {audio}")
    for md in sorted((root / "src/content" / col).glob("*.md")):
        rel_md = f"src/content/{col}/{md.name}"
        rel_mp3 = f"public/audio/{col}/{md.stem}.mp3"
        if rel_md in changed_paths and rel_mp3 not in changed_paths:
            p0.append(f"Content modified without refreshed audio: {rel_md} -> {rel_mp3}")

# 3. Editorial prose checks (contractions, double spaces, hyphenated front/back, JIRA caps)
contraction_re = re.compile(r"\b\w+'(?:t|ve|re|ll|d|m)\b|\b(?:it|that|what|there|here|let|who)'s\b", re.I)
for md in sorted((root / "src/content/blog").glob("*.md")):
    for idx, line in enumerate(md.read_text().splitlines(), 1):
        if line.lstrip().startswith("<"): continue
        for m in contraction_re.finditer(line):
            p1.append(f"[{md}:{idx}] Contraction in blog article: {m.group(0)}")
        if re.search(r"\b(?:front-end|back-end)\b", line, re.I):
            p1.append(f"[{md}:{idx}] Use closed compound frontend/backend")
        if re.search(r"\bJIRA\b", line):
            p1.append(f"[{md}:{idx}] Use Jira instead of JIRA")
        if "  " in line.strip():
            p1.append(f"[{md}:{idx}] Double space in prose")

pairs = [
    ("don't", "do not"), ("doesn't", "does not"), ("didn't", "did not"),
    ("isn't", "is not"), ("aren't", "are not"), ("it's", "it is"),
    ("that's", "that is"), ("let's", "let us"), ("you've", "you have"),
]
for md in sorted((root / "src/content/thoughts").glob("*.md")):
    txt = md.read_text()
    for c, u in pairs:
        if re.search(rf"\b{re.escape(c)}\b", txt, re.I) and re.search(rf"\b{re.escape(u)}\b", txt, re.I):
            p1.append(f"[{md}] Mixed contraction pair: '{c}' and '{u}'")
    if re.search(r"\bpeople that\b", txt, re.I):
        p1.append(f"[{md}] Prefer 'people who' over 'people that'")

print(f"P0 blockers: {len(p0)}")
for item in p0: print("  [P0]", item)
print(f"P1 editorial: {len(p1)}")
for item in p1: print("  [P1]", item)
EOF
```

In addition to the script, manually read the `git diff` of every modified Markdown, Astro, TypeScript, and CSS file to catch spelling mistakes, grammar issues, heading casing mismatches, diagram-to-text inconsistencies, and `P2` polish items.

## 4. Reporting Format & Commit Gate

Present the findings to the author **before** running `git commit` or `git push` using this structure:

- **P0 (Bloquant, à corriger avant commit)** : list each blocker with `file:line`, or `Aucun`.
- **P1 (Important, recommandé avant publication)** : list each error/inconsistency with `file:line`, or `Aucun`.
- **P2 (Mineur, optionnel)** : list subtle polish items, or `Aucun`.

**Gate rule**:
- If any **P0** item exists: do not commit; fix all P0 items first and re-run verification.
- If any **P1** or **P2** item exists: notify the author and wait for explicit confirmation (which items to fix vs. skip) before committing.
- If `0 P0`, `0 P1`, and `0 P2`: confirm the pre-commit review is clean and proceed with the commit (only run `git push` when explicitly requested by the author).
