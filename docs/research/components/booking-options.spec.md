# Booking options

Tony's pricing section switches by click between lower-volume and higher-volume packages. Each group has a distinct set of cards, and each card links to the project form. Desktop and mobile reference screenshots are in `docs/design-references/`.

Minh's version uses two quote paths, One-off and Ongoing. Each selection changes which options appear. One-off has Single edit and Video batch. Ongoing has Monthly editing and Agency support. Each card has a short description, output scope and a "Request a quote" link that targets #contact and passes the selected plan name to the parent. Quotes depend on scope. No rates, fixed revisions or delivery promises.

Implement `app/booking-options.tsx` with named export BookingOptions and `onSelect: (label: string) => void`. Use existing section, shell, typography, buttons and CSS variables, with two columns of cards above 560px and one at 560px and below. The One-off / Ongoing control is a segmented toggle with a sliding dark pill (see `warm-glass-theme.spec.md`, Tier toggle); cards use the glass Plan card style. Use aria-pressed for the controls and native links for contact. Keep static labels and copy in the component. Use only original text and existing project assets.
