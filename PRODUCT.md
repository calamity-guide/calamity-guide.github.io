# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Players of **CALAMITY**, the open-world *Jujutsu Kaisen*-inspired Roblox action RPG developed by Sushi Deluxe Studios (Early Access launched December 16, 2026). Visitors arrive mid-session or before locking a new character slot to plan their 20-point build, check active codes, verify weapon drop/acquisition paths (such as Playful Cloud), compare Cursed Techniques, and look up mechanics like Grade Vouchers and Binding Vows.

## Product Purpose
Provide a fast, player-verified wiki, live codes tracker, and interactive 20-point character build planner for CALAMITY on Roblox. Success means players can immediately jump into the Build Calculator or find verified mechanics, drops, and tier comparisons without wading through filler, fake code clickbait, or visual clutter.

## Positioning
Dedicated exclusively to Sushi Deluxe Studios' CALAMITY Roblox RPG (explicitly distinct from Terraria Calamity Mod) with an interactive, rule-enforced 20-point build calculator supporting live Big Three Clan discounts, Flaw refunds, Heavenly Restriction incompatibilities, and shareable build URLs alongside cross-checked Early Access guides.

## Operating Context
Desktop and mobile browsers used alongside Roblox gameplay sessions, Discord, and community Trello checks. Fast scanning, dark ambient lighting comfort, instant Pagefind search (`/`), and reliable static delivery matter more than decorative marketing flourish.

## Capabilities and Constraints
- Static Astro 7 + Tailwind CSS v4 + MDX + Pagefind site (`calamity.click`).
- Must preserve all 16 existing MDX guides, FAQ sections, Sources verification boxes, JSON-LD SEO schemas, Pagefind search index behavior, and all interactive Build Calculator math and URL serialization (`?b=` and `?preset=`).
- All factual game data (point costs, Early Access dates, 0 active codes status, developer attribution) must remain accurate and uninvented.

## Brand Commitments
- Name: **CALAMITY Wiki** (`CALAMITY.click`)
- Unofficial fan-run resource; maintain clear non-affiliation disclaimers.
- Visual reference bar: **Maxroll.gg (PoE2)** — modular, high-readability dark ARPG wiki & tool hub.
- Color restraint: Minimal, monochrome obsidian/charcoal dark neutral system with a **single Cursed Crimson primary accent** reserved strictly for primary CTAs and active states so colors never distract from content.
- Imagery: Rich, cohesive dark anime / Jujutsu Kaisen action RPG artwork integrated across the hero, hub tiles, guide cards, article headers, and tool headers (never a pure text site).

## Evidence on Hand
- 16 verified MDX guides in `src/content/guides/`
- Structured game data in `src/data/build-data.ts`, `src/data/codes.ts`, `src/data/weapons.ts`, `src/data/site.ts`
- Existing tier-list graphic at `public/images/calamity-tier-list.png`
- Brand icon assets at `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/og-image.png`

## Product Principles
- Clarity over decoration: visual hierarchy comes from neutral tonal steps, clean typography, and purposeful imagery rather than competing accent colors.
- Scannable first: every landing hub, directory, and tool puts the player one click away from their build or answer.
- Verified honesty: never fabricate active codes, unconfirmed drops, or fake game metrics.
- Tool-grade precision: interactive calculators and reference tables use tabular numerals, unambiguous states, and zero visual noise.

## Accessibility & Inclusion
- High-contrast dark theme (body text >= 4.5:1, large display text >= 3:1), visible keyboard focus rings, full mobile responsiveness, semantic landmarks, and `prefers-reduced-motion` respect.
