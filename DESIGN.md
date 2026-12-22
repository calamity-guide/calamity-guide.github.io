---
name: CALAMITY Wiki
description: Maxroll PoE2-inspired dark ARPG wiki and 20-point build planner built on monochrome obsidian surfaces, bespoke dark anime key art, and a single Cursed Crimson accent.
colors:
  obsidian-base: "#0b0c10"
  charcoal-surface: "#13151b"
  graphite-elevated: "#1b1e26"
  slate-inset: "#0e1015"
  hairline-subtle: "#222632"
  hairline-strong: "#323848"
  ink-primary: "#f1f3f6"
  ink-secondary: "#a7b0bf"
  ink-muted: "#707989"
  cursed-crimson: "#c93b4b"
  cursed-crimson-hover: "#db4858"
  cursed-crimson-text: "#e66a78"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.075rem"
    fontWeight: 400
    lineHeight: 1.95
    letterSpacing: "0.014em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.cursed-crimson}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.cursed-crimson-hover}"
  button-secondary:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  surface-card:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: CALAMITY Wiki

## Overview
**Creative North Star: "The Obsidian Shrine Codex"**

CALAMITY Wiki translates the disciplined, data-first dark ARPG hub architecture of **Maxroll PoE2** into the *Jujutsu Kaisen* world of Sushi Deluxe Studios' Roblox RPG. Instead of relying on neon gradients, rainbow badges, or text-only link tables, every surface is anchored by quiet obsidian-charcoal elevation layers and custom desaturated dark-anime key art.

Color is treated as a scarce signal rather than decoration. The interface removes competing cyan, amber, gold, and emerald chrome so players can scan build math, tier rankings, and mechanics tables for hours without visual fatigue. Only one accent—**Cursed Crimson**—speaks across the entire site, marking primary actions, active navigation/filter states, active Build Calculator selections, and critical over-budget warnings.

**Key Characteristics:**
- Monochrome cool-neutral obsidian/charcoal surface hierarchy (`#0b0c10` → `#13151b` → `#1b1e26`)
- Single Cursed Crimson primary accent (`#c93b4b` fill, `#e66a78` text) with zero competing secondary UI accents
- Image-anchored layout architecture: atmospheric full-bleed hero banner, 4-tile visual hub strip, 16:9 artwork guide cards, and scrimmed article/tool headers
- Calm editorial prose column (`72ch` max measure) paired with tabular monospace numbers for build points and patch dates

## Colors
A restrained monochrome obsidian foundation paired with a single Cursed Crimson signal color.

### Primary
- **Cursed Crimson** (`#c93b4b`): Solid primary CTAs (`Launch Build Calculator`, `Copy Shareable Build Link`), active navigation bottom underline, active Build Calculator option borders, and over-budget gauge fill.
- **Cursed Crimson Hover** (`#db4858`): Primary button hover state.
- **Cursed Crimson Text** (`#e66a78`): High-contrast text accent (≥5.2:1 on `#13151b`), focus rings, caret color, and subtle link hover/underline tint.

### Neutral
- **Obsidian Base** (`#0b0c10`): Global page canvas and hero/banner gradient sink.
- **Charcoal Surface** (`#13151b`): Standard cards, directory panels, FAQ container, and prose tables.
- **Graphite Elevated** (`#1b1e26`): Sticky Build Summary panel, search modal, table headers, and keycap badges.
- **Slate Inset** (`#0e1015`): Header bar, footer band, recessed calculator option cards, and point gauge well.
- **Hairline Subtle / Strong** (`#222632` / `#323848`): Crisp 1px card frames and hover elevation borders.
- **Ink Primary / Secondary / Muted** (`#f1f3f6` / `#a7b0bf` / `#707989`): Off-white headlines and prose, silver-gray descriptions, and quiet metadata.

### Named Rules
**The One-Signal Rule.** Never introduce secondary accent hues (cyan, amber, emerald, purple) into navigation, badges, headings, or calculator selection rings. Every selected option across Path, Clan, Technique, Perks, and Flaws shares the exact same Cursed Crimson border and tint.

**The Artwork-First Scrim Rule.** Every major page header, hub tile, and guide card pairs desaturated charcoal-and-crimson game artwork with a multi-stop gradient fading into `#0b0c10` so typography always exceeds WCAG AA contrast over imagery.

## Typography
**Display / Body / Mono Fonts:** `Bricolage Grotesque` (headings), `Source Sans 3` (UI and reading prose), and `JetBrains Mono` (point budgets, dates, keybinds, and tabular metadata).

### Hierarchy
- **Display** (`700`, `3rem–3.25rem`, `1.08` line-height, `-0.02em` tracking, `text-wrap: balance`): Homepage hero title.
- **Headline** (`700`, `1.5rem`, `1.25` line-height, `-0.02em` tracking): Page sections and MDX `h2` headings with a bottom hairline rule.
- **Title** (`700`, `1.05rem–1.125rem`, `1.35` line-height): Guide cards, directory headers, and calculator step titles.
- **Body** (`400`, `1.075rem`, `1.95–1.98` line-height, `+0.014em` tracking, `72ch` max-width): Calm editorial reading prose in MDX guides with dark-mode halation relief.
- **Label / Mono** (`500–600`, `0.75rem`, `tabular-nums`): Point costs, patch dates, reading times, keyboard shortcuts, and corner image tags.

## Layout
- Full-width `56px` (`h-14`) sticky minimal top bar (`#0d0e13/95`) with brand mark on the left and inline Pagefind search (`Ctrl K` / `/`) on the right—zero top nav link clutter.
- Persistent `232px` desktop left category sidebar (`fixed top-14 bottom-0 left-0`, offset via `lg:pl-[232px]`) organized into `Overview`, `EXPLORE THE WIKI` (6 categories with linear SVG icons and live article counts linking to `/guides/?cat=<key>`), and `RESOURCES` (`Build Calculator`, `Tier List`, `Codes Status`, `All Guides`, `About`, `CALAMITY on Roblox ↗`).
- Homepage cadence inside `max-w-6xl`: Wide rounded atmospheric Hero card → single-row `JUMP INTO` quick-jump strip → Asymmetric 1-Big (`58%`) + 4-Small (`2×2`) Full-Bleed Overlay Bento Featured Grid → Two-column split (Left: Filterable Horizontal Guide Feed; Right: `285px` sticky Utility Sidebar at `xl+`) → FAQ Accordion.
- Guide Articles & Build Calculator: Right sticky sidebar activates at `xl` (`>=1280px`) alongside the `232px` left category sidebar; at `1024px–1279px`, the reading/tool column expands full width with an inline collapsible TOC so content never squeezes.

## Elevation & Depth
Flat tonal layering with crisp 1px borders rather than ambient colored glows or heavy drop shadows. Elevation rises from Obsidian Base (`#0b0c10`) → Slate Inset (`#0e1015`) → Charcoal Surface (`#13151b`) → Graphite Elevated (`#1b1e26`). Hover states communicate interactivity by stepping the border from `#222632` to `#323848` (or `#4c5363`) and gently scaling card thumbnails (`scale(1.03)`).

## Shapes
- Modular cards and containers use subtle, architectural radii (`10px` / `0.625rem` on `.surface-card` and `.surface-elevated`; `8px` / `0.5rem` on buttons and inset option panels; `6px` on chips and corner tags).
- Full 4-sided 1px borders throughout; never use one-sided accent bars on rounded containers.

## Components
- **Top Navigation Bar:** Flat horizontal text links with `#a7b0bf` default, `#f1f3f6` hover, and a `2px` bottom Cursed Crimson bar on the active route. Zero colored pills inside navigation.
- **Visual Guide Card:** `16:9` top illustration with bottom dark gradient, muted dark corner category pill (`#0b0c10/85`), crisp title, 2-line description, and tabular metadata footer.
- **Primary / Secondary Buttons:** Solid Cursed Crimson (`#c93b4b`, hover `#db4858`) for the single primary action per region; flat charcoal (`#13151b`, border `#323848`) for secondary actions.
- **Calculator Option Card:** Recessed `#0e1015` button with `#222632` border and monochrome stat/cost pills; switches to `border-rose-500 bg-rose-500/12` with `aria-pressed="true"` when selected, and `opacity-35 cursor-not-allowed` when locked by Heavenly Restriction or flaw incompatibility.
- **FAQ Accordion:** Single grouped obsidian container with `1px` horizontal dividers and a rotating SVG chevron that turns `#e66a78` when expanded.

## Do's and Don'ts
### Do:
- **Do** keep at least 90% of every viewport in neutral obsidian/charcoal tones (`#0b0c10`, `#13151b`, `#1b1e26`) and reserve Cursed Crimson (`#c93b4b`) for primary CTAs, active selections, and critical over-budget errors.
- **Do** pair every hub tile, guide card, and top-level banner with a bespoke desaturated dark anime illustration from `public/images/` and a dark charcoal gradient scrim.
- **Do** use `font-variant-numeric: tabular-nums` on all build points, stat deltas, counts, and dates.

### Don't:
- **Don't** add eyebrow/kicker labels above headings, gradient text, or decorative radial background glows.
- **Don't** reintroduce cyan, amber, emerald, or purple badges/borders into UI chrome or calculator selection states.
- **Don't** render pure text-only card grids when a verified category or guide cover image belongs at the top of the card.
