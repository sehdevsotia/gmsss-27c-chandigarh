# Design Brief

## Direction

Institutional Authority + Accessibility — Government school website with deep royal blue primary, golden accents, and white clean layouts designed for credibility and ease of use.

## Tone

Refined minimalist with institutional weight. No decoration; every element serves hierarchy, readability, and government credibility.

## Differentiation

Gold accent underlines on key sections create subtle visual rhythm while maintaining professional sobriety.

## Color Palette

| Token      | OKLCH             | Role                                      |
| ---------- | ----------------- | ----------------------------------------- |
| background | 0.99 0 0          | White page background                     |
| foreground | 0.15 0 0          | Deep grey body text                       |
| card       | 1.0 0 0           | White card surfaces                       |
| primary    | 0.325 0.11 260    | Deep royal blue (header, nav, buttons)    |
| accent     | 0.68 0.18 85      | Golden (headings, highlights, borders)    |
| secondary  | 0.92 0.02 260     | Light blue tint (subtle section dividers) |
| muted      | 0.95 0 0          | Off-white (secondary backgrounds)         |

## Typography

- Display: Fraunces — Institutional serif for page headings, section titles, and principal's name
- Body: DM Sans — Professional sans-serif for all body text, navigation, and forms
- Scale: Hero `text-4xl font-display`, h2 `text-2xl font-display`, label `text-sm font-body`, body `text-base font-body`

## Elevation & Depth

Single-level card elevation with subtle shadow (`shadow-card: 0 1px 3px 0 rgba(26,58,107,0.1)`). No layered depth; surfaces are either card or background.

## Structural Zones

| Zone    | Background    | Border                        | Notes                                  |
| ------- | ------------- | ----------------------------- | -------------------------------------- |
| Header  | primary       | accent underline (4px)        | School name, logo area, white text    |
| Nav     | primary/50    | none                          | Navigation links in white              |
| Content | background    | section-divider (border-t)    | Main content with white bg             |
| Footer  | primary       | accent underline (top)        | Address block, contact, white text    |

## Spacing & Rhythm

Generous 48px/64px section gaps, 24px card padding, 16px internal rhythm. Minimal radius (4px on cards, 0 on utility elements). Whitespace as primary organizational tool.

## Component Patterns

- Buttons: Primary blue background, white text, 4px radius, minimal shadow on hover
- Cards: White background, subtle top border (4px accent), `shadow-card`, 24px padding
- Badges: Small pill shapes with muted background, primary text
- Links: Golden underline on hover, primary color text

## Motion

- Entrance: Subtle fade-in (0.3s) on page load, no animations on interaction
- Hover: Text underline color change to accent (0.3s), minimal lift on cards
- Decorative: None — motion is functional only

## Constraints

- No gradients on backgrounds (solid colors only)
- Accent gold used only on headings, borders, and CTAs (max 15% of page)
- Navigation bar always visible and sticky on desktop
- Forms use blue focus rings with golden outlines

## Signature Detail

Gold accent underline below header and key section dividers creates a refined institutional cadence without decoration.
