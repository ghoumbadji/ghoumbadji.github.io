# Design System Master File: georges.houmbadji

> **Source of Truth** generated and refined using `ui-ux-pro-max` (Swiss Modernism 2.0 + Minimal & Direct + Editorial Typography guidelines).

## 1. Visual Direction
- **Style**: Swiss Editorial Minimalism (print-inspired, zero SaaS/AI boilerplate).
- **Canvas**: Pure crisp white (`#FFFFFF`) in light mode; deep charcoal ink (`#111111`) in optional dark mode.
- **Anti-Patterns Strictly Avoided**:
  - No top rainbow/gradient bars or gradient favicons.
  - No SaaS 2x2 feature cards with colored top borders or pastel pill badges.
  - No decorative vertical bars next to headings.
  - No drop-shadow cards or scale-on-hover layout shifts.
  - No uppercase monospace eyebrow clichés above page titles.
  - No em dashes in copy.

## 2. Color Tokens (Single Cultured Accent)
- **Background**: `#FFFFFF` (Dark: `#111111`)
- **Subtle Surface**: `#F8F8F7` (Dark: `#181818`)
- **Primary Ink**: `#141414` (Contrast > 18:1 on white, WCAG AAA)
- **Secondary Ink**: `#444444` (Contrast > 9.7:1 on white, WCAG AAA)
- **Muted Ink**: `#595959` (Contrast > 7.0:1 on white, WCAG AAA)
- **Hairline Border**: `#E6E6E4` (Dark: `#27272A`)
- **Single Accent (Editorial Vermilion / Terracotta)**: `#B83B1D` (Hover: `#942C13`, Dark: `#E86F4D`)
- **Soft Highlight Tint**: `#FDEEE9` (Dark: `rgba(232, 111, 77, 0.16)`)

## 3. Typography (Source Sans Pro + Distill/Swiss Essay Scale)
- **Primary Sans**: `"Source Sans 3", "Source Sans Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", sans-serif`
- **Monospace (Code, Dates, Handle)**: `JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Standard Container**: `760px`; **Article Layout**: `1080px` (`230px` sticky left TOC + `720px` main essay column).
- **Article Scale (inspired by `dlouapre/nlp-before-llms`)**:
  - Article `h1`: `54px` (desktop), `44px` (tablet), `36px` (mobile)
  - Section `h2`: `32px`
  - Subsection `h3`: `22px`
  - Body text: `16px` (`line-height: 1.78`)
  - Header nav links: `17.5px` (`1.1rem`), handle `20.5px` (`1.28rem`)

## 4. Interaction & Accessibility Checklist
- `cursor-pointer` on all interactive buttons, links, and filter controls.
- `focus-visible` outlines only (no ring on mouse click).
- `150ms-200ms` color/border transitions only; zero layout shift.
- Full `prefers-reduced-motion` support.
- Consistent `24x24` viewBox SVGs; zero emoji UI icons.
