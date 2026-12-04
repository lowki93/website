# Principles

- Meaning never relies on hue alone: every text pair is at least 4.5:1 (3:1 for display text of 24 px or more), text is cream `#EDE6DA` on charcoal `#141210`, the one accent is light amber `#FFB340` with charcoal text on amber fills, links in content carry an arrow or underline, while top-bar navigation links and the brand mark are identified by the navigation landmark and underline on hover and focus (code-review-4), and no red/green or red-on-dark pairs are used. (D22 set the rule; D25 replaced its white/blue palette with Dojo; spec AC18)
- Responsive from phone to desktop, and honour `prefers-reduced-motion`: no animation, all content intact.
- Content stays readable and every link works without JavaScript and without scroll-driven animation support: nothing stays hidden waiting for an animation.
- External links open in a new tab with `noopener`.
- Never render a placeholder: a missing fact is hidden or falls back (no email hides it, no results hides the Results block, no article URL links to the Medium profile, contact falls back to LinkedIn).
- All content lives in one easy-to-edit source, separate from layout.
- No page ships runtime JavaScript (JSON-LD data blocks are not scripts that run). ([ADR-0001](adr/0001-static-site-generated-by-bun.md))
- All asset and page paths are relative: the site works both at `https://kevinbudain.fr/` and at its github.io address under `/website/`. ([ADR-0002](adr/0002-github-pages-hosting.md))
- Every page has a twin in the other language at the same path, with or without the `/en/` prefix (`/projects/x/` and `/en/projects/x/`); links stay relative. ([ADR-0005](adr/0005-french-root-english-under-en.md))
- No third-party request at runtime: fonts and assets are self-hosted. ([ADR-0003](adr/0003-self-hosted-fonts.md))
- Every behaviour that can be asserted on rendered HTML has a test at `render()` or `renderProject()`. ([ADR-0004](adr/0004-single-render-test-seam.md))
