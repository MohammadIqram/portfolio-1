---
name: Warm Editorial Portfolio
colors:
  surface: '#fff8f4'
  surface-dim: '#e1d8d2'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2eb'
  surface-container: '#f5ece6'
  surface-container-high: '#f0e6e0'
  surface-container-highest: '#eae1da'
  on-surface: '#1f1b17'
  on-surface-variant: '#4c463f'
  inverse-surface: '#34302b'
  inverse-on-surface: '#f8efe8'
  outline: '#7e766f'
  outline-variant: '#cfc5bc'
  surface-tint: '#645d58'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1f1b17'
  on-primary-container: '#8a827d'
  inverse-primary: '#cec5be'
  secondary: '#725b39'
  on-secondary: '#ffffff'
  secondary-container: '#fedeb3'
  on-secondary-container: '#78603f'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#321200'
  on-tertiary-container: '#b6744b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eae1da'
  primary-fixed-dim: '#cec5be'
  on-primary-fixed: '#1f1b17'
  on-primary-fixed-variant: '#4b4641'
  secondary-fixed: '#fedeb3'
  secondary-fixed-dim: '#e0c299'
  on-secondary-fixed: '#281801'
  on-secondary-fixed-variant: '#584324'
  tertiary-fixed: '#ffdbc8'
  tertiary-fixed-dim: '#ffb68b'
  on-tertiary-fixed: '#321200'
  on-tertiary-fixed-variant: '#6d3915'
  background: '#fff8f4'
  on-background: '#1f1b17'
  surface-variant: '#eae1da'
typography:
  display-xl:
    fontFamily: Playfair Display
    fontSize: 4.5rem
    fontWeight: '400'
    lineHeight: '1.05'
    letterSpacing: -0.03em
  display-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 2.75rem
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Playfair Display
    fontSize: 3.25rem
    fontWeight: '400'
    lineHeight: '1.15'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 2.25rem
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 2rem
    fontWeight: '500'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: '1.35'
  body-lg:
    fontFamily: DM Sans
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.65'
  body-md:
    fontFamily: DM Sans
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: DM Sans
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.5'
  meta-mono:
    fontFamily: Space Mono
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.12em
  meta-mono-bold:
    fontFamily: Space Mono
    fontSize: 0.6875rem
    fontWeight: '700'
    lineHeight: '1.4'
    letterSpacing: 0.15em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4.5rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3.5rem
---

## Brand & Style
The design system establishes an editorial luxury identity for a Senior Software Engineer, evoking the tactile refinement of high-grade art books, independent quarterly journals, and bespoke atelier folios. It rejects conventional corporate-tech aesthetics in favor of considered typography, unhurried negative space, and quiet structural authority.

The experience communicates profound craft, architectural intent, and intellectual depth. Layouts rely on deliberate asymmetry, fine hairline borders resembling bookbinding signatures, and calculated typographic contrast where serif flourishes balance technical monospaced indices.

## Colors
The palette is built on paper-like substrate tones and artisanal pigments:

- **Canvas & Background:** `#FAF7F2` delivers a tactile, warm off-white foundation reminiscent of heavyweight cotton rag paper.
- **Surface Layering:** `#FFFFFF` is reserved for elevated presentation cards, architectural panels, and focus zones.
- **Ink & Hierarchy:** `#1A1612` serves as deep charcoal ink for high-contrast headlines and structural framing. `#6B6560` provides warm, low-fatigue secondary body contrast.
- **Accents:** `#E8C9A0` (sand wheat) serves as the primary gilded accent for highlights and luxury focal cues. `#F4A97C` (soft terracotta) provides warmth for active states and project callouts. `#BDD5C8` (sage mist) introduces calm balance for technical status tags and live indicators.
- **Hairlines:** `#F2E6D9` forms soft, barely-there structural borders that delineate editorial columns without visual weight.

## Typography
Typographic rhythm mirrors traditional editorial layouts through a strict tri-font pairing:

- **Playfair Display:** Carries literary gravitas. Utilize italic styling intentionally for poignant keywords within large displays to create editorial contrast. Keep letter spacing slightly tightened at display scales.
- **DM Sans:** Delivers contemporary legibility across bio blocks, project summaries, and interface controls.
- **Space Mono:** Functions as the technical ledger. Always set in all-caps with generous tracking (`0.12em` to `0.15em`) for issue dates, version numbers, technical stacks, and section indices.

## Layout & Spacing
The layout employs an asymmetric, fluid grid informed by luxury magazine publications:

- **Grid Architecture:** 12-column asymmetric grid on desktop; 6-column on tablet; 4-column on mobile. Off-center column splits (e.g., 5-column editorial bio paired with a 7-column specimen showcase) reinforce an intentional book-like cadence.
- **Negative Space:** Breathing room takes precedence over content density. Major section dividers utilize wide vertical cadences (`space-xl` multiplied by 1.5) paired with full-bleed `1px` hairlines (`#F2E6D9`).
- **Margins & Safe Zones:** Canvas margins shift from generous dynamic paddings on handheld devices to sweeping gallery gutters on desktop displays to frame the portfolio as an exhibition piece.

## Elevation & Depth
Depth avoids artificial layered drop shadows or intense blur effects. Instead, spatial hierarchy relies on material layering and ambient warm light:

- **Ground Layer:** Base `#FAF7F2` canvas creates a matte paper ground.
- **Paper Surface (Cards & Folios):** Crisp `#FFFFFF` surfaces sit directly atop the cream canvas, anchored solely by ultra-fine hairline boundaries (`1px solid #F2E6D9`) and an ultra-diffused, warm atmospheric shadow: `0 12px 32px -4px rgba(26, 22, 18, 0.04), 0 4px 12px -2px rgba(26, 22, 18, 0.02)`.
- **Hover & Focus Depths:** Interactive elements lift subtly using an expanded warm glow: `0 20px 40px -8px rgba(26, 22, 18, 0.07)`, paired with a delicate gold tint transition on borders (`#E8C9A0`).

## Shapes
Geometry is disciplined, architectural, and grounded:

- **Structural Corner Radius:** A restrained `0.25rem` (Soft) radius is applied to standard cards, project modules, and input elements, evoking crisp guillotine-cut paper edges rather than digital softness.
- **Badges & Labels:** Micro-badges, technical tags, and pill chips utilize `0.25rem` up to `0.5rem` (`rounded-lg`) to balance the monospaced mechanical text inside them.
- **Media Displays:** Photography, code canvases, and architectural diagrams retain sharp, clean lines framed by hairlines.

## Components

### Buttons & Interactive Links
- **Primary Action:** Solid `#1A1612` fill with `#FAF7F2` typography, set in `DM Sans` 500. `0.25rem` border radius, padding `0.875rem 1.75rem`. Hover state introduces a smooth shift to a warm terracotta tint (`#2E2721`) with slight upward translation.
- **Editorial Text Links:** High-contrast underline using `#E8C9A0` offset by `4px`, transitioning to `#1A1612` on hover with a graceful expansion of the underline stroke.
- **Secondary Ghost Action:** Transparent background framed by a `1px` `#1A1612` or `#F2E6D9` border with `#1A1612` text.

### Chips & Technical Stack Badges
- Background in subtle `#FAF7F2` or washed sage `#BDD5C8` at 15% opacity.
- Border: `1px solid #F2E6D9`.
- Typography: `Space Mono` uppercase (`meta-mono`), letter-spacing `0.12em`.
- Padding: `0.35rem 0.75rem`.

### Project Showcase Cards
- Background: Pure `#FFFFFF` surface with `1px solid #F2E6D9` border.
- Layout: Asymmetric interior layout featuring large serif titles, categorized issue numbers in monospaced metadata, warm summary copy, and external link arrows.
- Padding: `space-lg` to `space-xl` internal gutters.

### Form Inputs & Fields
- Substrate: `#FFFFFF` or translucent cream `#FAF7F2`.
- Border: Minimal `1px solid #F2E6D9` baseline or perimeter container. Focus switches the border color to `#1A1612` without harsh rings.
- Label: Positioned above in `Space Mono` uppercase tracking.

### Lists & Case Study Ledger
- Unordered lists eschew conventional bullets; they employ fine em-dashes (`—`) or monospaced indices (`01`, `02`, `03`) colored in `#E8C9A0`.
- Rows are separated by hairline borders (`1px solid #F2E6D9`) with expanded vertical padding for comfortable reading.