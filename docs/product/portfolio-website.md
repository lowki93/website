# Portfolio website

## Problem

Kevin Budain is an iOS tech lead who builds products end to end and is looking for a lead or product builder role, open to short consulting on the side. LinkedIn reads like a CV, hides most of it behind a sign-in wall and buries what he builds under a list of employers. A visitor has no single place that shows in seconds what he does, what he built and how to reach him.

## Audience

Recruiters and hiring managers first, then teams needing short iOS help, and tech peers (engineers) looking at an iOS/Swift profile. Success is a click on a contact link (LinkedIn first).

## Positioning

A **showcase, not a CV**: Kevin is presented as a **product builder** and iOS tech lead. No employer timeline, no career stats, no downloadable CV. Companies appear only as the context of a project; a "Full career on LinkedIn" link covers the rest.

**What Kevin is looking for** is said at once and drives every call to action: a **lead or product builder role (CDI) first** (tech lead, head of mobile, AI-native product roles), **short iOS consulting second**. Every page leads to hiring first; consulting is offered next to it, never instead of it.

## Navigation path

A visitor always has a next step: home → project row → project page → "Hiring someone who ships like this? Let's talk" (LinkedIn), with "Ask about consulting" beside it and the next project below. The hero's main button goes straight to contact.

## Pages

Bilingual and animated: French at the root, English under `/en/`, every page in both languages with the same slugs. Each page is in one language end to end (dates and accessibility labels included); proper names, article titles (the Medium articles stay in English) and job and role names (e.g. "Product builder", "iOS engineer") stay English everywhere. Fixed top bar jumping to Work, About, Contact (from a project page, to those sections of the home page), followed by a language switch: a plain "EN" (on French pages) or "FR" (on English pages) link to the same page in the other language.

### Home (`/` in French, `/en/` in English)

Short enough to read in under three screens on a desktop and four on a phone.

| Order | Section | Content |
|---|---|---|
| 1 | Hero | Status badge "Open to lead & product builder roles", h1 "Product builder." (only h1), one-line subline. Main button "Hiring? Let's talk" (to contact), secondary "See my work" |
| 2 | Work | Five numbered project rows: meta line (kind, context, years), title, one-line summary, arrow. The whole row links to the project page |
| 3 | About | Optional photo, short statement in Kevin's voice, one line of background, "How I work" (soft skills) and "What I do" (know-how) as two short lists, "Full career on LinkedIn", and the two Medium articles. Without a photo the text takes the whole width |
| 4 | Judo | "Road to LA 2028." band (international judoka for Cameroon) |
| 5 | Contact | "Hiring a product builder? Let's talk" (LinkedIn); LinkedIn, GitHub and Medium; beside it "Also available: short iOS consulting" with three offers |
| 6 | Footer | |

### Project page (`/projects/<slug>/` in French, `/en/projects/<slug>/` in English)

One per project, same layout: back link, number and meta line, title (h1), lead; **The challenge**, **What I did**, **Results** (only when measured results are given); facts (context, years, keywords, links, related project); a call to action band (hiring, then consulting); link to the next project.

## Projects

In this order, employer work first:

1. **Fantasy sports, with cards you own** (Sorare): one iOS codebase for football, NBA and MLB, Swift 6, rewritten navigation.
2. **A phone in your pocket** (Aircall): calling app from its first commit, PJSIP SDK, live in three months, rebuilt in SwiftUI.
3. **Voice, done right** (Async): voice-first messaging app in SwiftUI, own recorder and player, Node.js backend.
4. **swift-routing**: open-source SwiftUI navigation library; links to its repository and its story.
5. **Harness**: monorepo playground building one product across backend, web, iOS and Android with an AI-agent workflow.

Project pages only state facts Kevin gave. Results are left out until he provides measured figures.

This site itself is not showcased.

## Contact and links

LinkedIn is the primary contact, for hiring and for consulting, and the link to the full career. No email is shown while none is provided. External links open in a new tab.

## Visual direction

Dojo: warm charcoal, cream text, light amber accent, heavy grotesque display type. Masked line reveals, drawn rule, numbered project rows that fill amber on hover or keyboard focus, project titles that morph between the list and their page, a short amber load intro ("Product / builder.") on the home page lasting about 2.5 s that never blocks clicks.

## Accessibility and motion

- Every text pair is at least 4.5:1 (3:1 for display text of 24 px or more); meaning never relies on hue; links carry an arrow or underline.
- Reduced motion: no intro, no rotation, no reveal, no fill; all content visible.
- Without JavaScript or without scroll-driven animation, all content stays visible and every link works.
- Real links, logical heading order, visible focus, decorative elements hidden from assistive tech.
- Phone layout (390 px): no horizontal overflow, 20 px side margins (40 px on desktop), project rows in one column, top bar in one row.

## Content management

All content (projects and their pages, articles, links, about, contact), in both languages, lives in one easy-to-edit source. A missing fact is hidden, never shown as a placeholder: no email, hide it; no results, hide the Results block; no article URL, link to the Medium profile; contact falls back to LinkedIn.

## SEO and GEO

- Home title "Kevin Budain — iOS Tech Lead & Product Builder"; each project page has its own title, description and canonical URL, in the page language. Each page sets `<html lang>`, its own canonical URL and `hreflang` alternates `fr`, `en` and `x-default` (French).
- Structured data (JSON-LD): a `ProfilePage` about Kevin as a `Person` on the home page; a `CreativeWork` (or `SoftwareSourceCode` with its repository) by Kevin on each project page.
- `sitemap.xml` lists every page in both languages; `robots.txt` points at it; each language has an `llms.txt` that summarises Kevin, his projects and how to reach him for AI assistants: `/llms.txt` in French, `/en/llms.txt` in English, each linking to the other.

## Out of scope

- Blog or CMS, contact form or backend, analytics or tracking.
- Browser-language detection or redirecting `/` to `/en/` (revisit if international visitors leave from the French home); redirecting the old English URLs.
- Translating the Medium articles or project slugs; any language other than French and English; remembering the visitor's language choice.
- Employer timeline, career statistics, downloadable CV.
- App screenshots or project images. The only photo is Kevin's own, optional, in About.
- The other visual directions (A v1, A1 Keynote, A3 Instruments, B Xcode).
- A freelance-first positioning (rates, booking page).

## Known limit

Very large screens (1920 px and up) are not adapted: content stays a centred 1280 px column with fixed-size headings. Revisit if the site looks too small on large displays.

## Not yet decided

Hosting, domain and build stack (planning step).
