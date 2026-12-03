# 0002 - GitHub Pages hosting

**Status:** Accepted
**Date:** 2026-12-03

## Context

The site needs free hosting with no extra account, staying in the repo.

## Decision

Host on GitHub Pages, deployed by a GitHub Actions workflow on every push to `main` (verify, build, upload `dist/`). The site is served at the custom domain `https://kevinbudain.fr/` (the `lowki93.github.io/website` address redirects to it).

## Consequences

- Free and in-repo.
- The repo is private, so Pages needs GitHub Pro or a public repo; the owner must enable Pages.
- The github.io address serves the site under `/website/`, so all asset paths must be relative (never root-absolute).
- Asset paths stay relative, so the site works on the custom domain and the github.io address alike.

## History

| Date | Status | Change |
|---|---|---|
| 2026-12-03 | Accepted | Created from decision D31 |
| 2026-12-03 | Accepted | Custom domain kevinbudain.fr (decision D35) |
