# 0004 - Single render test seam

**Status:** Accepted
**Date:** 2026-12-03

## Context

The build is a pure `render(content)` function (see [0001](0001-static-site-generated-by-bun.md)), so most behaviour can be asserted on its HTML output.

## Decision

One test seam: the rendered HTML of `render(site, lang)`, `renderProject(site, lang, index)` and `pages(site)` (`site` holds the French and English `Content`, see [0005](0005-french-root-english-under-en.md)), tested with `bun test` (structure, section order, single h1, external links new tab with `noopener`, no bracketed placeholders, missing facts hidden, title/description/social tags), plus a palette contrast test (>= 4.5:1). Added to `.agentic.json` verify. Motion, mobile and reduced motion are checked by eye in a browser.

## Consequences

- Fewest seams; everything automatable is automated.
- New behaviour visible in rendered HTML needs a test at `render()` or `renderProject()`.
- Motion and responsive layout have no automated coverage and rely on manual checks.

## History

| Date | Status | Change |
|---|---|---|
| 2026-12-03 | Accepted | Created from decision D33 |
| 2026-12-03 | Accepted | Project pages tested at `renderProject()` |
| 2026-12-04 | Accepted | Seam takes the language: `render(site, lang)`, `renderProject(site, lang, index)`, `pages(site)`; a parity test checks French and English hold the same structure (D16, D18) |
