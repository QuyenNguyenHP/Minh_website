# RvAbout Specification

## Overview
- **Target file:** `app/rv-about.tsx` (styles in `app/globals.css`, block "Rivok sections")
- **Screenshot:** `docs/design-references/rivok/rivok-about-1440.png`, `rivok-about-390.png`
- **Source:** https://rivok-studio.framer.media `section#about` (data-framer-name "About")
- **Interaction model:** static (no appear or scroll animation measured at any scroll offset)

## DOM Structure
section.rv-about
- figure.rv-tilt.left (img) — absolute, rotated
- figure.rv-tilt.right (img) — absolute, rotated
- div.rv-about-title (flex column, centre, gap 40px)
  - h1 eyebrow (source: p)
  - p body text: DM Sans spans mixed with Playfair italic `<em>` highlights

## Computed Styles (1440px)
- section: padding 150px 50px 0 (150 includes 104px of Rivok's fixed nav; our nav is sticky so we use 70px top), flex column centre, position relative
- title wrapper: width 1340px max 1440px, gap 40px
- eyebrow: DM Sans 500 16px / 19.2px, uppercase, color rgb(1,1,1), centre
- body: DM Sans 400 50px / 75px, letter-spacing -0.5px, centre, pre-wrap
- highlight: Playfair Display italic 600, same size/line-height, color rgb(79,5,30)
- left image: 162x163, top 358.2px, left 75px, transform rotate(-15.25deg) (matrix .964787,-.263031), overflow clip, object-fit cover
- right image: 128x129, top 392.2px, left 1212px (right 100px), rotate(15.25deg)
- both: box-shadow rgb(0,0,0) 0 0 50px 0 inset (hidden under the image)

## States & Behaviors
N/A: no hover, no appear effect (checked at offsets -700…+200 and on load).

## Assets
- Rivok uses two portraits of its own team. **Not reused**: Minh's site shows Minh's illustrations `public/media/hero.webp` (left) and `public/media/short.webp` (right).

## Text Content
Source (verbatim): "More Than Editing. We Tell Stories" / "At RIVOK, We Believe Great Video Editing Is More Than Cuts, Transitions, And Effects. It's About Finding The *Right Moments*, Building *Emotion*, And Turning Raw Footage Into A *Story Worth Watching*."
Minh's page: same structure, Minh's own copy (see component).

## Responsive Behavior
- ≥810px: as above
- <810px: padding 50px 16px 0; eyebrow 14px/16.8px; body 30px/39px; tilted images hidden
