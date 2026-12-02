# Portfolio website

## Problem

Kevin Budain is an iOS tech lead who builds products end to end and is looking for a Tech Lead or Head of Mobile role. LinkedIn reads like a CV, hides most of it behind a sign-in wall and buries what he builds under a list of employers. A visitor has no single place that shows in seconds what he does, what he built and how to reach him.

## Audience

Recruiters and tech peers (engineers) looking at an iOS/Swift profile. Success is a click on a contact link (LinkedIn first).

## Positioning

A **showcase, not a CV**: Kevin is presented as a **product builder**. No employer timeline, no career stats, no downloadable CV. Companies appear only as the context of a project; a "Full career on LinkedIn" link covers the rest.

## Page

One page, English only, animated. Fixed top bar jumping to Projects, About, Writing, Contact.

| Order | Section | Content |
|---|---|---|
| 1 | Hero | h1 "Product builder." (only h1), "Kevin Budain · Paris" above, one-line subline. Primary action "See my projects" (scrolls to projects), secondary "GitHub" |
| 2 | Projects | Five numbered projects (below) |
| 3 | About | Short statement in Kevin's voice (product first, then architecture) and "Full career on LinkedIn" |
| 4 | Writing | Two Medium articles on SwiftUI navigation |
| 5 | Judo | "Road to LA 2028." (professional judoka); large outline "LA 2028" (desktop) / "LA28" (phone) growing from the centre |
| 6 | Contact | "Open to Tech Lead & Head of Mobile roles"; main action opens LinkedIn; LinkedIn, GitHub and Medium listed |
| 7 | Footer | |

## Projects

Each shows a meta line (kind, context, years), a description and tags, with the approved mockup copy.

1. **swift-routing**: open-source SwiftUI navigation library; links to its repository and the article explaining it.
2. **Harness**: monorepo playground building one product across backend, web, iOS and Android with an AI-agent workflow; link to its repository.
3. **Fantasy sports, with cards you own** (Sorare): iOS app for collecting and lining up digital player cards across football, NBA and MLB; one codebase for every sport, Swift 6, rewritten navigation.
4. **A phone in your pocket** (Aircall): VoIP app built from scratch.
5. **Voice, done right** (Async): voice app.

This site itself is not showcased.

## Contact and links

LinkedIn is the primary contact and the link to the full career. No email is shown while none is provided. External links open in a new tab.

## Visual direction

Dojo: warm charcoal, cream text, light amber accent, heavy grotesque display type. Masked line reveals, drawn rule, rotating stamp, numbered project rows that fill amber (hover on pointer devices, scroll-driven on touch), a short amber load intro ("Product / builder.") lasting about 2.5 s that never blocks clicks.

## Accessibility and motion

- Every text pair is at least 4.5:1 (3:1 for display text of 24 px or more); meaning never relies on hue; links carry an arrow or underline.
- Reduced motion: no intro, no rotation, no reveal, no fill; all content visible.
- Without JavaScript or without scroll-driven animation, all content stays visible and every link works.
- Real links, logical heading order, visible focus, decorative elements hidden from assistive tech.
- Phone layout (390 px): no horizontal overflow, 20 px side margins (40 px on desktop), stamp hidden, project rows in one column, top bar in one row.

## Content management

All content (projects, articles, links, about, contact) lives in one easy-to-edit source. A missing fact is hidden, never shown as a placeholder: no email, hide it; no article URL, link to the Medium profile; contact falls back to LinkedIn.

## SEO

Title "Kevin Budain — Product Builder & iOS Tech Lead", English language, meta description and social preview tags describing Kevin as a product builder.

## Out of scope

- Blog or CMS, contact form or backend, analytics or tracking, multiple pages.
- French version or language switch.
- Employer timeline, career statistics, downloadable CV.
- Photos, app screenshots or project images.
- The other visual directions (A v1, A1 Keynote, A3 Instruments, B Xcode).

## Known limit

Very large screens (1920 px and up) are not adapted: content stays a centred 1280 px column with fixed-size headings. Revisit if the site looks too small on large displays.

## Not yet decided

Hosting, domain and build stack (planning step).
