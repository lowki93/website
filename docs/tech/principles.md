# Principles

- Meaning never relies on hue: every text pair is at least 4.5:1 (3:1 for display text of 24 px or more), primary buttons are white on black, links and accents use light blue `#4DA3FF` and always carry an arrow or underline, the one warm accent is light amber `#FFB340` with dark text on fills, and no red/green or red-on-dark pairs are used.
- Responsive from phone to desktop, and honour `prefers-reduced-motion`: no animation, all content intact.
- Content stays readable and every link works without JavaScript and without scroll-driven animation support: nothing stays hidden waiting for an animation.
- External links open in a new tab with `noopener`.
- Never render a placeholder: a missing fact is hidden or falls back (no email hides it, no article URL links to the Medium profile, contact falls back to LinkedIn).
- All content lives in one easy-to-edit source, separate from layout.
