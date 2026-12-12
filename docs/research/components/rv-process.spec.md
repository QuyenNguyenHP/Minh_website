# RvProcess Specification

## Overview
- **Target file:** `app/rv-process.tsx`
- **Screenshot:** `docs/design-references/rivok/rivok-process-1440.png`, `-1440-b.png`, `-390.png`
- **Source:** `section#process`
- **Interaction model:** scroll-triggered appear (once) for the big word; rest static.

## DOM Structure
section (padding 120px 0 0, flex column centre)
- container (max-width 1305px, padding 0 50px, height 486.6px, overflow clip)
  - big word "PROCESS" (source: PNG 1205x487, Anton, vertical gradient maroon → transparent). Rebuilt as SVG text so it can be recoloured.
- main row (width 100%, height 271px, relative)
  - line: absolute top 3px, full width, 2px, dashed
  - cards row: flex, padding 0 50px, gap 26px, centred; 5 cards 247x271
    - card: number art column (PNG 114x512 shown 60–89 x 271, rotateY(14.8deg)): dot at top (y≈4px), dashed vertical line to y≈53px, Anton numeral y 56→212px, colour rgba(79,5,30,.2)
    - text: absolute top 145px, padding-left 40px, flex column gap 8px
      - h3: DM Sans 600 24px/24px rgb(1,1,1)
      - p (source h6): DM Sans 400 16px/19.2px, max-width 269px

## Behaviors
- **Big word appear:** trigger when it enters the viewport; opacity 0 → 1 and translateY(298px) → 0. Sampled: 0 ms .29/211px, 100 ms .65/105px, 200 ms .87/38px, 300 ms .96/13px, 700 ms done → ease-out spring ≈ cubic-bezier(.16,1,.3,1) 0.8s.

## Text Content (source)
Brief — We understand your goals, audience and creative direction.
Footage Review — We organize your footage and identify the strongest moments.
Edit — Story, pacing, sound, motion and color come together.
Review — You receive the first cut and share your feedback.
Deliver — Final video exported in the required formats.
Minh's page uses Minh's own five steps in first person.

## Responsive Behavior
- <810px: padding 50px 16px 0; big word 358x145; no line or dots; rows stacked with 20px gap; numeral Anton 100px/100px rgba(79,5,30,.2) at left 0; h3 18px/18px and p 14px/16.8px start 27px from the left, overlapping the numeral; row height 100px
