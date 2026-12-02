# 0003 - Self-hosted fonts

**Status:** Accepted
**Date:** 2026-12-03

## Context

The design uses Bricolage Grotesque, Instrument Sans and IBM Plex Mono. Loading them from Google Fonts sends visitor requests to a third party.

## Decision

Serve self-hosted woff2 files (OFL licence) for the three families, downloaded once from Google Fonts with the owner's approval and shipped with the site. No request to Google at runtime.

## Consequences

- GDPR-friendlier and faster: no third-party request at runtime.
- Font files are committed and shipped in `dist/`.
- Adding or changing a font means downloading and committing a new file.

## History

| Date | Status | Change |
|---|---|---|
| 2026-12-03 | Accepted | Created from decision D32 |
