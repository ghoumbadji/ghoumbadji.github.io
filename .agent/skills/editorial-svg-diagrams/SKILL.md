---
name: editorial-svg-diagrams
description: >-
  Use this skill whenever creating or redesigning technical architecture,
  workflow, pipeline, fan-out/fan-in, hierarchical tree, or sequence diagrams
  as inline SVGs for Georges Houmbadji's Astro blog. Enforces a crisp,
  OpenAI-inspired editorial vector style (thin ink borders, open chevrons,
  rounded orthogonal connectors, monospace uppercase labels, minimalist line
  icons, restrained semantic pastels) with automatic light/dark mode support
  and zero CommonMark breakage.
---

# Editorial SVG Diagrams

Use this skill whenever the user asks for a block diagram, architecture diagram, workflow diagram, pipeline diagram, or sequence diagram inside a blog article (`src/content/blog/*.md`).

## 1. Visual Design System (Non-Negotiable Invariants)

Every diagram must follow this exact visual grammar:

### Canvas & Framing
- **No outer gray card or border around the diagram**: `.article-figure` renders transparently directly on the page background (`var(--bg)`).
- **Optional top-left title**: Only when the diagram needs a standalone header (`15px`, `font-weight="600"`, `fill="var(--text-primary)"`, no underline, no box).
- **Concise caption**: Place a single-sentence summary in `<figcaption>` below the `</svg>` tag.

### Geometry, Strokes & Connectors
- **Thin ink strokes**: `stroke="var(--text-primary)"`, `stroke-width="1.2"` (use `1.1` for small inner tool pills). Never use drop shadows, gradients, or thick decorative borders.
- **Crisp small corner radii**: `rx="4"` to `rx="6"` for boxes and containers. Never use pill shapes (`rx="20"`) or clunky Visio decision diamonds (`<polygon>`).
- **Orthogonal routing with rounded bends**: Every connector runs strictly horizontally and vertically with smooth quadratic corners (`Q`, radius `5` to `6`). Never draw diagonal lines.
- **Open chevron arrowheads only**: Never use filled triangles. Define one unique open-chevron marker per SVG (prefix the `id` per figure, e.g., `fig1-chevron`, `fig2-chevron`, to prevent DOM ID collisions across multiple diagrams on the same page):

```xml
<defs>
<marker id="fig1-chevron" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
<path d="M 2 1.5 L 7.5 5 L 2 8.5" fill="none" stroke="var(--text-primary)" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" />
</marker>
</defs>
```

- **Breathing gap before target edges**: End every arrow `4px` to `6px` before the destination rectangle border or lifeline so the chevron never collides with the box stroke.
- **Line semantics**:
  - **Solid** (`stroke-width="1.2"`): deterministic / primary synchronous flow.
  - **Dotted** (`stroke-dasharray="2.5 3"`): optional branches, async updates, feedback loops, tool calls, nested grouping boxes, and bottom explanatory brackets.
  - **Dashed** (`stroke-dasharray="5 5"`): vertical lifelines in sequence diagrams.

### Color Palette (Restrained Semantic Pastels, Light & Dark Mode Safe)
- Never hardcode `#000`, `#fff`, or saturated/neon colors. Always use the CSS custom properties from `src/styles/global.css`:
  - `var(--bg)`: default fill for monochrome diagrams and standard nodes. Prefer pure monochrome (`var(--bg)` + `var(--text-primary)`) whenever color is not carrying a semantic distinction.
  - `var(--diagram-blue)`: primary path, upstream inputs, or main system lane (`#edf3fc` light / `rgba(106, 168, 255, 0.14)` dark).
  - `var(--diagram-warm)`: secondary path, intermediate checks, processing gate, or auxiliary lane (`#fdf2e9` light / `rgba(251, 191, 136, 0.13)` dark).
  - `var(--diagram-green)`: approved output, validated delivery, or downstream outcome (`#e8f5ee` light / `rgba(74, 222, 128, 0.12)` dark).
- Use **at most 2 to 3 pastel fills** in any diagram.

### Typography & Icons
- **Component titles (prose nodes)**: `font-family="var(--font-sans)"`, `font-size="12.5"` to `13.5`, `font-weight="600"`, `fill="var(--text-primary)"`.
- **Subtitles / bullet lines inside prose nodes**: `font-family="var(--font-sans)"`, `font-size="11"`, `fill="var(--text-muted)"` (or `var(--text-primary)` for short left-aligned bullet lists `• Item`).
- **Edge labels, tool pills, and system/data stage boxes**: **UPPERCASE MONOSPACE** (`font-family="var(--font-mono)"`, `font-size="9.5"` to `11`, `letter-spacing="0.05em"`, `fill="var(--text-primary)"`). Stack long edge labels cleanly on 2 short lines centered over the arrow (e.g., `SEMANTIC` / `RETRIEVAL`, `PREPARED` / `PLACEMENT`).
- **Minimalist line icons** (optional, `16px` to `18px`, `fill="none"`, `stroke="var(--text-primary)"`, `stroke-width="1.4"`, `stroke-linecap="round"`, `stroke-linejoin="round"`): place centered above a card title or inline to the left of a container/tool label. Never use emojis or filled colored icons.

## 2. Five Standard Diagram Archetypes

Pick the archetype that best matches the concept being explained:

### A. Parallel / Decoupled Flow (Horizontal)
- **When to use**: Comparing or separating two concurrent paths (e.g., main answer path vs. auxiliary service).
- **Structure**: Left entry node (`var(--bg)`) splitting orthogonally into two horizontal lanes (top lane in `var(--diagram-blue)`, bottom lane in `var(--diagram-warm)`), with optional dotted cross-lane arrows (`CONVERSATION UPDATES`).

### B. Nested System / Orchestrator Container (Horizontal)
- **When to use**: Explaining an agent, orchestrator, or service with internal tools, sub-components, and an external feedback loop.
- **Structure**:
  - Left input boxes merging orthogonally into a large outer container (`rx="6"`, `fill="var(--bg)"`) with a top-left header (`icon` + **Title** + muted subtitle).
  - Inside: a dotted sub-container (`stroke-dasharray="2.5 3"`) housing compact horizontal monospace tool pills (`icon` + `TOOL NAME`, `rx="4"`), plus dotted downward fan-out arrows to evaluation/value cards and an optional dotted bottom bracket with centered caption text.
  - Right: an external feedback/results box connected via bidirectional dotted horizontal arrows.

### C. Sequence Diagram (Vertical Lifelines)
- **When to use**: Showing step-by-step protocol handshakes, checks, confirmations, and rejection/fallback paths across 2 to 4 actors or services.
- **Structure**:
  - Top row: bold sans-serif column headers (`13px`, `font-weight="600"`, **no boxes around headers**).
  - Vertical dashed lifelines (`stroke-dasharray="5 5"`) centered under each header from top to bottom.
  - Action cards (`rx="4"`, left-aligned prose text `11.5px`, `padding` ~`14px`, width `170` to `210px`) placed directly **over** the lifelines (`fill` covers the dashed line cleanly). Color cards by phase: `var(--diagram-warm)` for preparation/checks, `var(--diagram-green)` for confirmed delivery/success, `var(--bg)` for fallback/rejection.
  - Horizontal solid arrows between card edges and lifelines (stopping `5px` before the lifeline) with uppercase monospace labels centered cleanly **above** each arrow (`PREPARED PLACEMENT`, `IF APPROVED`, `CONFIRM DELIVERY`).
  - Vertical solid drop arrow along a lifeline for fallback/abort branches ending above a white fallback box (`If rejected or interrupted: ...`).

### D. Fan-Out / Fan-In Pipeline (Horizontal, Monochrome)
- **When to use**: Explaining multi-branch retrieval, indexing, routing, or map-reduce pipelines.
- **Structure**:
  - Pure monochrome (`var(--bg)` cards, `var(--text-primary)` borders).
  - Left prose/bullet input card -> solid labeled arrow (`ENCODE MEANING`) -> middle stage card -> orthogonal rounded 3-way split (solid arrows for main branches, dotted arrow for optional branches) -> 2 columns of icon + uppercase monospace cards -> clean orthogonal 3-way merge -> right summary card.

### E. Top-Down Hierarchical Tree (Vertical Tiers)
- **When to use**: Showing taxonomy, fan-out/fan-in data governance, or multi-stage aggregation pipelines.
- **Structure**:
  - Wide flat rectangles (`height="42"` to `46`, `rx="4"`) with centered uppercase monospace labels (`10.5px` to `11px`).
  - Horizontal symmetrical bus lines with rounded 90-degree bends and open chevrons connecting tiers.
  - Color each semantic tier distinctly: top/source tier `var(--diagram-blue)`, central gate/processing tier `var(--diagram-warm)`, bottom output tier `var(--diagram-green)`.

## 2.5 Visual Rhythm, Hierarchy & Label Hygiene

- **Visual pacing**: Aim for **2 to 3 well-spaced diagrams** per long article, placed in prose-heavy sections. Avoid adding a diagram inside sections that already contain multiple prompt cards or tables unless it clarifies a genuinely complex relationship.
- **Separate primary flow from supporting actors**: Never place a pipeline output on the same visual row or tier as supporting collaborators or feedback loops. Keep the primary `Input -> Process -> Output` axis unmistakable (for example left -> center -> right with solid arrows) and place supporting actors on a clearly separated secondary axis (for example below the central process box with dotted bidirectional arrows).
- **Section-scoped, tool-agnostic labels**: Only reference concepts already introduced in the current section (no unexplained shorthand or forward references), omit specific vendor or tool names (such as `Jira`) when illustrating a general concept, and match card label capitalization to the article's *sentence case* headings (for example `3. Submission & review`).

## 3. Markdown & Astro Embedding Rules

1. **Zero blank lines and zero 4-space indentation inside `<figure class="article-figure">...</figure>`**:
   CommonMark terminates raw HTML blocks on blank lines and turns 4-space-indented SVG tags into Shiki `<pre><code>` blocks. Every line between `<figure class="article-figure">` and `</figure>` must start at column 0 with no empty lines.
2. **Coordinate math first**:
   - Use a landscape `viewBox` between `760` and `860` wide (matches the article prose column cleanly).
   - Calculate exact box centers, text widths (approx. `7px` per character at `12.5px` sans-serif, `6.5px` per character at `10.5px` monospace), arrow start/end coordinates, and label clearances before writing the SVG so no label ever touches a border or arrow.
3. **Accessibility**:
   - Always set `role="img"` and a clear `aria-label="..."` on `<svg>`.
   - Escape XML entities inside SVG text (`&amp;`, `&lt;`, `&gt;`).
4. **Audio sync compatibility**:
   - `<figure>` elements are automatically skipped by `src/components/AudioPlayer.astro`, `scripts/generate_audio.py`, and `src/utils/readingTime.ts`. Adding or editing a `<figure class="article-figure">` never alters the spoken block count.

## 4. Mandatory Verification Checklist

After adding or updating any diagram, run the following checks with Node 20:

```bash
export PATH="/home/hgeorges/.nvm/versions/node/v20.19.6/bin:$PATH"
export ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp
cd ~/.gemini/antigravity/scratch/georges-houmbadji-blog

npm run build

python3 - << 'EOF'
import glob, re, xml.etree.ElementTree as ET

for path in sorted(glob.glob("dist/blog/*/index.html")):
    html = open(path).read()
    assert "&#x3C;rect" not in html and "&#x3C;path" not in html, f"Broken CommonMark SVG in {path}"
    svgs = re.findall(r'<figure class="article-figure">\s*(<svg.*?</svg>)', html, re.S)
    marker_ids = []
    for svg in svgs:
        root = ET.fromstring(svg)
        for m in root.iter("marker"):
            mid = m.attrib.get("id")
            assert mid not in marker_ids, f"Duplicate SVG marker id {mid} in {path}"
            marker_ids.append(mid)
print("All inline SVG diagrams verified.")
EOF

(! grep -rnI '—' dist/)
```

Confirm `astro check` reports `0 errors` and `0 warnings`, and visually verify the diagram in both light and dark modes.
