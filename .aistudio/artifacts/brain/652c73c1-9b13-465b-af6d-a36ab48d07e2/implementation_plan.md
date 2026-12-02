# PRANA — Hero Viewport Fit & Single-Column Footer Layout

This update removes the thin white strip visible below the home page hero banner on standard laptop/desktop viewports and simplifies the footer by placing all navigation and collection links into a single clean vertical column while preserving the brand logo and tagline on the left.

## User Review & Critical Decisions

> [!IMPORTANT]
> Both visual adjustments reflect your confirmed layout preferences from clarification.

- **Confirmed Decision 1 — Footer Layout**: Keep the PRANA logo mark and `"Fine jewellery inspired by natural stones, personal meaning, intention, and individuality."` tagline on the left, and stack all links (`Navigation` and `Collection Forms`) into a single clean vertical column instead of a multi-column link grid.
- **Confirmed Decision 2 — Hero Gap Removal**: Expand the hero banner height dynamically to fill the remaining initial viewport below the sticky header so no thin white gap peeks underneath the coastal driftwood photograph at the bottom edge of the screen.

## 1. Overview & Core Concept

- **What It Does**: Creates an uninterrupted first-screen presentation on the home page where the hero banner meets the bottom edge of the viewport cleanly, and streamlines the global footer shared across all five standalone HTML pages (`Home`, `Customize`, `About Us`, `Reviews`, `Contact`).
- **Target Audience / Persona**: First-time visitors and mobile/desktop shoppers browsing natural-stone bracelets, pendant chains, and signet rings on PRANA's static storefront.
- **Key Value**: Cleaner above-the-fold visual framing without stray whitespace and calmer, scannable footer navigation.

## 2. User Experience & Visual Design

- **Key User Flows**:
  - *Above-the-Fold Arrival*: Visitor lands on the home page and sees the sticky glass navigation bar at the top followed immediately by the full-bleed coastal driftwood hero filling the remaining screen height cleanly down to the fold edge, with no white sliver below the photograph.
  - *Footer Discovery*: Visitor scrolls to the bottom of any page and sees a quiet two-part composition—PRANA logo and brand statement on the left, paired with one single-column vertical list of links on the right, followed by the existing copyright baseline.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Minimalist boutique jewellery editorial restraint with generous `#FFFFFF` whitespace below the hero and quiet hairline dividers.
  - *Color Palette & Typography*: Preserves the pure `#FFFFFF` canvas, `#28193A` deep plum display ink, `#4A3960` body copy, `#6C5B82` muted section labels, `#3B2654` primary action tone, `Cormorant Garamond` display headings, and `Jost` sans-serif links.
  - *Component Styling & Layout*:
    - Hero banner uses `min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-76px)]` (matching the exact `64px` mobile / `76px` desktop header heights) with `object-cover` positioning so it fills the initial fold cleanly across laptop, desktop, and mobile viewports without clipping or leaving a white bottom strip.
    - Footer switches from a 3-zone grid (`Brand` + `2-column Navigation` + `Collection Forms`) to a clean balanced 2-zone horizontal split on desktop (`Brand + Tagline` left, `1 single vertical link column` right) that collapses gracefully on mobile, preserving `44px` minimum touch targets on every link.
- **Interactive Feedback & Motion**: Preserves existing link hover transitions (`<= 200ms`), direct `.html` multi-page navigation, category pre-selection into the homepage collection grid, and smooth in-page scroll anchors.

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Single Unified Link Column in the Footer**:
  - *Chosen Approach*: Keep the PRANA mark and tagline intact on the left, and stack `Navigation` links (`Home`, `Customize`, `About Us`, `Reviews`, `Contact`) and `Collection Forms` (`Bracelets`, `Chains`, `Rings`) in a single vertical column (`grid-cols-1` / `flex-col`) on the right.
  - *Why*: Eliminates the wide multi-column link spread shown in your screenshot while preserving every working link (`44px`+ touch height) and keeping the left-hand brand statement anchored cleanly.
  - *Alternatives Considered*: Stacking the entire footer including the brand logo into one centered column (passed over per your preference to keep the brand tagline on the left).
- **Decision 2 — Viewport-Exact Hero Minimum Height (`100svh - headerHeight`)**:
  - *Chosen Approach*: Compute the hero minimum height relative to `100svh` minus the sticky navbar height (`64px` mobile, `76px` tablet/desktop), while retaining a comfortable floor (`min-h-[540px]` / full-bleed `object-cover`) and zero extra margins.
  - *Why*: Fixed pixel heights such as `640px` fall `20px–45px` short on common `768px`–`800px` laptop viewports, exposing a thin white band below the dark hero edge. Using `100svh` minus the exact header height closes that gap across laptop, desktop, and mobile screens.
  - *Alternatives Considered*: Increasing the fixed pixel height to `760px` (passed over because it still leaves gaps on taller screens or pushes primary CTAs below the fold on smaller screens).

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Layout Flow**:

```
┌────────────────────────────────────────────────────────────────────────┐
│ Sticky Top Bar (64px mobile / 76px desktop)                            │
├────────────────────────────────────────────────────────────────────────┤
│ Hero Banner (min-height: 100svh - header height, full-bleed image)     │
│  • Left Editorial Copy + Primary CTAs                                  │
│  • Right Coastal Bracelet Focal Area (zero bottom white gap)           │
├────────────────────────────────────────────────────────────────────────┤
│ Home Sections / Subpage Content                                        │
├────────────────────────────────────────────────────────────────────────┤
│ Global Footer (all 5 standalone .html pages)                           │
│  ┌──────────────────────────────┬────────────────────────────────────┐ │
│  │ Brand Mark + Tagline         │ Single Vertical Column             │ │
│  │ "Fine jewellery inspired..." │  • Navigation (1-col vertical)     │ │
│  │                              │  • Collection Forms (1-col below)  │ │
│  └──────────────────────────────┴────────────────────────────────────┘ │
│  Copyright Baseline                                                    │
└────────────────────────────────────────────────────────────────────────┘
```

- **Interactive Component & State Mapping**:
  - *Navigation & Category Links*: Clicking any link in the single-column footer routes cleanly across the standalone static HTML pages (`Home`, `Customize`, `About Us`, `Reviews`, `Contact`) or jumps directly to `#collection` with the chosen category filter (`Bracelets`, `Chains`, `Rings`) saved across page loads.
  - *Static Build Synchronization*: After updating the shared UI components, static compilation regenerates the standalone stylesheet, classic browser JavaScript bundle, and all five `.html` pages so local `file://` opening and GitHub Pages branch deployments remain completely in sync.
