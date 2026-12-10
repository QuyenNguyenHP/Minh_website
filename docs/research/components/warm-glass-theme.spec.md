# Warm glass theme specification

Source: https://www.editsbytony.com (theme layer "GIAO DIEN V2" in `/style.css`), surveyed 2026-12-10 with headless Chromium at 1440, 768 and 390 px. Values are from `getComputedStyle()` or the stylesheet's last-applied rule. Minh's content stays; only layout, styling and motion follow the reference.

- **Target files:** `app/globals.css`, `app/page.tsx`, `app/booking-options.tsx`, `app/booking-options.module.css`
- **Screenshots:** `docs/design-references/tony-1440.jpg`, `docs/design-references/tony-390.jpg`
- **Interaction model:** static layout + scroll-driven reveals (IntersectionObserver) + scroll-driven step rail + click-driven pricing toggle + time-driven ticker

## Tokens

| Token | Value |
| --- | --- |
| bg | `#F2EADF`, body also has 3 radial gradients: `1100px 680px at 88% -8%, #F8E4CF→0 62%`; `900px 620px at -12% 26%, #EADBC6→0 60%`; `900px 700px at 105% 62%, #F1DDC6→0 60%` |
| ink / ink-2 | `#3A2416` / `#7A6352` |
| line | `rgba(58,36,22,.12)` |
| gold / gold-hi / gold-lo / accent | `#B5774A` / `#E2B48A` / `#8A5430` / `#E07B39` |
| dark / on-dark / on-dark-2 | `#34210F` / `#F6EEE4` / `#CDB9A6`; footer bg `#2E1C10` |
| sans | `-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif`, body 17px/1.6 (16px under 560px) |
| serif | `ui-serif, "New York", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` |
| glass | bg `rgba(255,255,255,.38)`, border `1px solid rgba(255,255,255,.7)`, shadow `inset 0 1px 0 rgba(255,255,255,.8), 0 24px 60px rgba(110,70,35,.14)`, `backdrop-filter: blur(22px) saturate(1.4)` |
| shadow | `0 1px 2px rgba(90,55,25,.05), 0 14px 36px rgba(90,55,25,.1)` |
| ease / ease-io | `cubic-bezier(.15,0,.2,1)` / `cubic-bezier(.65,0,.35,1)` |
| wrap | `min(1160px, 100% - 40px)`; narrow `min(760px, 100% - 40px)`; under 560px `calc(100% - 32px)` |

## Type

- h1 (hero, two lines, centered): serif 500, 60px/1.04 at 1440 (`clamp(38px, 4.4vw, 60px)`; under 560px `clamp(34px, 9.6vw, 44px)`), letter-spacing -.015em. Line 1 ink, line 2 `#B58A6A`.
- h2: serif 500, `clamp(34px, 4.2vw, 54px)`/1.05, letter-spacing -.015em.
- h3: sans 680, 19px/1.1, -.01em.
- Section eyebrow `.eb`: sans 650 18px/1, letter-spacing .18em, uppercase, ink-2, gap 9px, then a 7px accent dot with `0 0 0 4px rgba(224,123,57,.16)` ring. Margin-bottom 14px.
- Hero eyebrow: 12px/1 650, letter-spacing .14em, ink, same dot, margin-bottom 18px.
- Section lead `.sec-head p`: 18px, ink-2, margin-top 12px. `.sec-head` max-width 640px, margin-bottom 36px.
- Gold text (stat badge): serif italic 500, gradient `180deg #EBA874 0, #C9773F 58%, #9A5528 100%` clipped to text.

## Components

- **Section:** padding 88px 0 (64px under 860px).
- **Nav:** sticky, padding 12px 16px 0 (10px 10px 0 under 560px). Pill: `width min(1180px,100%)`, height 62px, grid `1fr auto 1fr`, padding `0 8px 0 28px`, radius 999px, bg `rgba(255,255,255,.42)`, glass border, shadow `inset 0 1px 0 rgba(255,255,255,.8), 0 12px 34px rgba(110,70,35,.12)`; scrolled (>~10px): bg `.58`, shadow `…0 16px 40px rgba(110,70,35,.18)`; transition `box-shadow .4s ease, background .4s ease`. Links 15px ink-2, gap 26px, hover ink. Logo centered (720 weight). Right side gap 20px. Under 860px: grid `auto 1fr`, height 56px, padding `0 6px 0 20px`, links and FAQ hidden, logo left.
- **btn:** inline-flex, min-height 52px, padding 0 26px, radius 999px, 650 16px/1; transition `transform .2s, box-shadow .2s, background .2s`; active translateY(1px). sm: 40px, 0 18px, 14px. Arrow svg 18px, margin-left 8px, hover translateX(3px) .4s ease.
  - gold: color `#FFF8F0`, bg `linear-gradient(180deg,#CC946A,#AD6C3C)`, shadow `inset 0 1px 0 rgba(255,255,255,.35), 0 10px 26px rgba(140,80,40,.28)`; hover shadow `…0 14px 32px rgba(140,80,40,.36)`, translateY(-1px); sheen `::after linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%)` sweeps -130%→130% over .9s on hover, and loops every 6s on the hero button.
  - glass: ink, bg `rgba(255,255,255,.45)`, border `rgba(255,255,255,.8)`, blur 14px, shadow `inset 0 1px 0 rgba(255,255,255,.8), 0 8px 22px rgba(110,70,35,.1)`; hover bg `.62`.
- **Stats:** glass, radius 30px, padding 26px 8px, 4 cols (2 under 980px, row-gap 18px), margin-top 26px. Item: grid, gap 8px, centered, padding 6px 10px, `+ .st` border-left `1px solid rgba(58,36,22,.1)`. Value serif 500 `clamp(30px,3.4vw,46px)/1`; badge variant gold italic `clamp(24px,2.6vw,34px)`. Label 600 12px/1.3, .1em, uppercase, ink-2.
- **Review card:** glass, radius 28px, padding 26px, flex column gap 14px. Stars accent 18px gap 3px. Quote serif italic 500 18px/1.5 with curly quotes. Caption 14px; sub 13px ink-2. Grid 3 cols gap 14px (1 col under 980px).
- **Ticker:** bg `rgba(255,255,255,.3)`, blur 16px, border-block `1px solid rgba(255,255,255,.7)`. Inner: flex, gap 28px, padding 18px 0, 650 `clamp(18px,2vw,24px)/1`, -.01em; odd items serif italic 600 in gold; separators `✦` accent .7em. `marquee 38s linear infinite` to translateX(-50%); paused on hover.
- **Feature card:** glass, radius 26px, padding 30px 28px 34px (20px 20px 22px under 560px); hover bg `.55` over .5s ease. Top row: flex space-between, margin-bottom 18px; icon 46px circle, padding 11px, stroke `#FFF6EC`, bg `radial-gradient(circle at 35% 30%, #EDB98C, #C47F4C 60%, #9C5A2C)`, shadow `0 6px 14px rgba(150,90,45,.25)`; number 600 13px/1, .1em, accent. p 16px ink-2 margin-top 10px. Grid 3 cols gap 16px (2 under 980px, 1 under 560px).
- **Steps:** narrow wrap, grid gap 14px. Card glass radius 28px, padding 24px 26px, flex gap 20px. Number circle 44px, 700 18px. Unlit: bg `rgba(255,255,255,.5)`, `inset 0 0 0 2px rgba(184,138,61,.45)`, color gold-lo, scale .86; lit: `linear-gradient(180deg,#EBB990,#C47F4C)`, white, `0 0 0 6px rgba(224,123,57,.18)`, scale 1; transition .6s ease. Rail: absolute left 48px, top/bottom 46px, 2px, `rgba(184,138,61,.2)`; fill `linear-gradient(180deg,#EBB990,#E07B39)` scaleY by scroll progress. p 16px ink-2 margin-top 6px. Centered gold CTA after, margin-top 40px.
- **Tier toggle:** inline-grid 2 cols, gap 4px, padding 5px, radius 22px, bg `rgba(255,255,255,.5)`, border line, shadow token, margin-bottom 28px. Button padding 12px 20px, min-width 210px, radius 17px, left aligned; b 700 16px/1.1; span 500 13px/1.2 ink-2. Selected: color gold-hi, span on-dark-2. Sliding bg: dark `#34210F`, inset 5px, width `calc(50% - 7px)`, transform `translateX(calc(100% + 4px))` over .7s ease. Under 560px full width, button padding 11px 12px, b 15px, span 12px.
- **Plan card:** glass radius 28px, padding 28px 24px, flex column; list 15px ink-2 gap 10px with check marks (10×6px, 2px gold border-left/bottom, rotate -45deg).
- **FAQ:** narrow; details border-bottom `rgba(58,36,22,.12)`; summary 650 18px, padding `22px 40px 22px 0`; `+` at right 4px, top 16px, 400 28px/1 accent, rotate 45deg when open (.2s ease); answer 17px ink-2, padding-bottom 22px.
- **Form section:** grid `.9fr 1.1fr`, gap 56px (1 col, gap 36px under 860px). Copy p 18px ink-2 margin-top 14px. Ticks list margin-top 26px gap 12px, 600 weight, padding-left 30px, check 12×7px 2.5px gold. Form glass radius 26px, padding 30px (22px 18px under 560px), gap 16px; label 650 14px gap 7px; inputs min-height 50px, padding 12px 14px, radius 14px, 16px, bg `rgba(255,255,255,.7)`, border `rgba(58,36,22,.16)`; focus border gold + `0 0 0 3px rgba(184,138,61,.25)`. row2 2 cols gap 14px (1 under 560px).
- **Footer:** bg `#2E1C10`, color on-dark-2, padding 40px 0 110px, 14px. Big logo block border-bottom `rgba(244,236,221,.1)`, padding 4px 0 26px, margin-bottom 30px. Links gap 10px 22px, hover gold-hi.
- **Sticky CTA (under 860px):** fixed bottom, padding 12px 16px + safe area, bg `linear-gradient(180deg, rgba(242,234,223,0), rgba(242,234,223,.96) 35%)`, full-width gold button.
- **Lightbox backdrop:** `rgba(46,28,16,.86)`.

## States & behaviors

- **Reveal on scroll:** `[data-rv]` starts opacity 0, translateY(26px); `.in` → none. Transition `opacity .8s ease-io, transform 1s ease`, delay `var(--d)` (siblings stagger by 90ms). Scale variant (form): translateY(18px) scale(.95) blur(6px). IntersectionObserver threshold .12, rootMargin `0px 0px -6% 0px`, unobserve after first hit. Only when JS adds `html.mo` and the user has no reduced-motion preference.
- **Feature card inner:** h3 and p fade up 10px with extra delays of 420ms and 560ms.
- **Nav scrolled:** see Nav.
- **Hover:** glass cards → bg `.55`; nav links ink-2 → ink; glass btn → `.62`; gold btn sheen + lift.
- **Tier toggle:** click, sliding dark pill .7s ease, text color .5s ease.

## Responsive

- 980px: features, plans and stats drop to 2 columns; reviews to 1.
- 860px: nav collapses (links hidden), form stacks, section padding 64px, sticky CTA shows.
- 560px: body 16px, wrap 32px gutters, features and plans 1 column, hero buttons full width.
