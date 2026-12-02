# 0002 - GitHub Pages hosting

**Status:** Accepted
**Date:** 2026-12-03

## Context

The site needs free hosting with no extra account, staying in the repo.

## Decision

Host on GitHub Pages, deployed by a GitHub Actions workflow on every push to `main` (verify, build, upload `dist/`). The default URL is `lowki93.github.io/website`; a custom domain can come later.

## Consequences

- Free and in-repo.
- The repo is private, so Pages needs GitHub Pro or a public repo; the owner must enable Pages.
- The site is served under `/website/`, so all asset paths must be relative (never root-absolute).
- A custom domain later should not require path changes.

## History

| Date | Status | Change |
|---|---|---|
| 2026-12-03 | Accepted | Created from decision D31 |
