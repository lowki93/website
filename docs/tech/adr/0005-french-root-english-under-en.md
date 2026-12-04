# 0005 - French at the root, English under /en/

**Status:** Accepted
**Date:** 2026-12-04

## Context

The site launched English only (product doc, "English only"). Kevin is based in Paris, the domain is kevinbudain.fr and the first audience is French recruiters and companies; international visitors still need English. Hosting is static GitHub Pages with no runtime JavaScript ([0001](0001-static-site-generated-by-bun.md), [0002](0002-github-pages-hosting.md)), so no server redirect or language detection is possible.

## Decision

- **URLs:** French at the root (`/`, `/projects/<slug>/`), English under `/en/` (`/en/`, `/en/projects/<slug>/`). Full parity: every page exists in both languages, with identical slugs (not translated).
- **Language switch:** a plain link in the header of every page, no JavaScript, leading to the same page in the other language (home to home, project to the same project).
- **One language per page:** every visible text, accessibility label and date is in the page language. Exceptions: proper names, article titles (the Medium articles stay English, marked `lang="en"`) and job and role names, which stay English on every page.
- **Search engines:** each page sets `<html lang>`, its own canonical URL and `hreflang` alternates `fr`, `en` and `x-default` (pointing to French). `sitemap.xml` lists every page in both languages. Each language has its own `llms.txt`: `/llms.txt` in French for the French pages, `/en/llms.txt` in English for the English pages, each linking to the other (D20).
- **Accepted limits:** no redirect by browser language (`/` always serves French), and no redirect of the old English URLs (`/` and `/projects/<slug>/` now serve French).

This supersedes the earlier "English only" choice. How content is split per language is a plan-step decision, not recorded here.

## Rationale

French first matches the domain and the main audience. A full English twin avoids sending international visitors to a partial site. Prefix-based URLs keep switching a fixed, link-only operation that works on static hosting.

## Alternatives Considered

- Browser-language redirect: needs JavaScript or a server, unavailable here.
- Translated slugs: switching language would no longer be a fixed prefix.
- Redirecting the old English URLs: GitHub Pages cannot redirect cleanly; the site is recent and few links exist.

## Consequences

- Visitors and old links to `/` now land on French; they reach English through the switch or `hreflang`.
- Revisit the missing language redirect if measurement shows international visitors leaving from the French home.
- Every page and test now exists in two languages; new text needs both versions.
- Out of scope: other languages, remembering the visitor's choice, translating the articles.

## History

| Date | Change |
|---|---|
| 2026-12-04 | Created; supersedes the "English only" choice of the portfolio website |
| 2026-12-04 | One `llms.txt` per language (D20 supersedes the single English file of D10); content split per language file (D15) |
