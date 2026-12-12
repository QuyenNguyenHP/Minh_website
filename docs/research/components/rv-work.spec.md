# RvWork (3D coverflow) Specification

## Overview
- **Target file:** `app/rv-work.tsx`
- **Screenshot:** `docs/design-references/rivok/rivok-work-1440.png`
- **Source:** `section#work` (data-framer-name "Video's")
- **Interaction model:** drag-driven (cursor: grab). Not time-driven (transforms unchanged over 5 s). Click does nothing on the source.

## DOM Structure
section (padding 100px 0 0, height 760px, overflow hidden, flex centre)
- stage: 1440x660, absolute, perspective 1200px, transform-style preserve-3d, flex centre
  - card wrappers: 320x660, absolute left 560px, transform-style preserve-3d, transition box-shadow .2s
    - card: 320x660, border-radius 30px, overflow hidden
      - video: muted, loop, playsInline, object-fit cover (played by JS when visible)

## Card transform by distance d from centre (desktop, measured)
| |d| | translateX | rotateY (sign of d) | scale (x,y) | opacity | z-index |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1000 |
| 1 | 350.8px | 17deg | .88 | 1 | 980 |
| 2 | 666.4px | 15deg | .78 | 1 | 960 |
| 3 | 950px | 13deg | .68 | .775 | 940 |
| 4 | 950px | 13deg | .68 | .325 | 920 |
transform = translateX(x) rotateY(θ) scale(s); left cards (d<0) have negative x and negative θ.
Values interpolate linearly for fractional d during drag.

## Behaviors
- **Drag:** pointer drag of 200px moves the strip by 0.625 card (≈320px per card), continuous.
- **Release:** snaps to the nearest card with a spring, settled in ≈600–700 ms.
- **Video:** only cards in view play (5 of 63 playing on the source); others paused.
- Minh addition: tap the centre card opens the existing project dialog (video with sound); tap a side card brings it to centre; arrow keys move one card.

## Assets
- Source videos are Rivok's stock clips: **not reused**. Minh's cards cycle `public/media/{ads,saas,short,youtube}-demo.mp4` with their `.webp` posters (from `app/content.ts`).

## Responsive Behavior
- 768px: card 322.5x500, offsets 343.2 / 650.9 / 926.4; section padding 50px top, height 550px
- 390px: card 300x500, offsets 302 / 571 / 810
- breakpoint 810px; offset factor ≈ 0.861 at 390, 0.978 at 768, 1 on desktop

## Minh's change (12/12/2026)
At the owner's request the coverflow is shown at 75% of the measured size: card 240x495 (mobile 242x375 / 225x375), offsets x0.75, stage 495px (mobile 375px), section 570px with 75px top padding (mobile 413px / 38px), radius 22.5px, perspective 900px, drag 240px per card. Constant `SIZE` in `app/rv-work.tsx`.

Update: scale lowered to 68% (card 217.6x449, mobile 219.3x340 / 204x340, stage 449px / 340px, section 517px / 374px, perspective 816px). The card video is scaled 1.5x from the top edge to hide the captions burned into the bottom 31% of the demo clips.
