# Tattoo Studio Demo --- Product & Implementation Plan

## Product goal

Create a premium, mobile-first, single-page website demo that can be
presented to a tattoo studio owner. Reuse stable engineering foundations
from the existing Beauty Parlour project, but create a distinct
tattoo-studio identity and customer journey.

## Audience and primary conversion

**Audience:** people considering a tattoo and wanting to evaluate the
studio's artwork, styles, artist, location, and enquiry process.

**Primary conversion:** appointment enquiry by WhatsApp or a clearly
labelled enquiry form.

**Secondary conversion:** Instagram visit and studio location/map visit.

A submitted enquiry is not a confirmed appointment unless a real booking
backend and availability system are implemented.

## Positioning

-   Premium, artistic, confident, clean.
-   Dark editorial / gallery-inspired visual language.
-   Artwork is the hero; interface should frame it rather than compete
    with it.
-   Avoid cliché skull/gothic decoration unless the actual studio's
    brand calls for it.
-   Use restrained motion and typography to create a luxury feel.

## Page architecture

1.  Navbar and mobile navigation
2.  Hero with strong CTA and featured artwork
3.  Studio introduction
4.  Tattoo styles / services
5.  Portfolio gallery
6.  Artist profile
7.  Appointment enquiry
8.  Aftercare / FAQ
9.  Contact, location and social links
10. Footer and demo disclaimer

## Reusable foundations to audit

Potentially reusable from the existing project, subject to code
review: - React + TypeScript + Vite setup - Tailwind/CSS tokens and
responsive utilities - Container, Section, Button and Badge primitives -
Centralized business configuration - Gallery/lightbox interaction -
WhatsApp URL helper and contact link validation - SEO metadata and safe
demo mode - Image component patterns

Must be reworked: - Beauty-specific names, copy, data, icons and section
composition - Color palette and typography - Service categories and
cards - Bridal package patterns - Beauty-related image assets -
Beauty-specific navigation and CTA labels

## Suggested content model

Keep content editable and centralized where practical.

-   `studio`: name, tagline, description, city, address, phone,
    WhatsApp, Instagram, map URL
-   `artists[]`: name, role, short bio, portrait image, specialties
    (only verified/placeholder content)
-   `styles[]`: title, description, image, starting price (optional; do
    not invent real prices)
-   `portfolio[]`: image, alt text, style/category, optional caption
-   `faqs[]`: question, answer
-   `contact`: enquiry destination and link configuration

Use placeholders for all unconfirmed client facts.

## Booking/enquiry scope

For the first demo: - Name - Phone/WhatsApp number - Tattoo idea /
description - Preferred style (optional) - Placement and approximate
size (optional) - Preferred date (optional)

Possible implementation: - A WhatsApp prefilled enquiry link, or - A
form that clearly explains how it is submitted and where data goes.

Do not create a fake success state. If no backend exists, explain that
the request opens WhatsApp or that the form is a visual demo.

## Animation system

Use a small, consistent set of motion patterns: - Hero reveal - Section
reveal - Image reveal - Card hover/press - Mobile navigation
transition - Lightbox transition

Engineering rules: - Transform and opacity first. - IntersectionObserver
for viewport reveals where suitable. - Reduced-motion support. - No
scroll-jacking. - No essential content hidden behind animation. - Avoid
heavy parallax and large blur filters. - Avoid layout shift by reserving
image space. - Keep mobile interactions touch-friendly.

## Responsive test matrix

Test: - 320px - 360px - 390px - 768px - 1024px - 1440px

Check: - Horizontal overflow - Hero crop and CTA stacking - Navigation
and mobile menu - Gallery grid and lightbox - Form field usability -
Typography and line lengths - Footer and contact actions

## Asset workflow

The user will supply logo and tattoo images in `public/`.

Before using them: - List exact filenames. - Inspect dimensions and
formats. - Map each asset to a section. - Use local paths only. - Never
guess filenames. - Do not reuse beauty-parlour assets. - Use fallback
treatment if an asset is missing. - Optimize loading and responsive
display.

Suggested asset naming (only rename if it helps and after confirming
files): - `studio-logo.svg` - `hero-tattoo.webp` -
`artist-portrait.webp` - `portfolio-01.webp` - `portfolio-02.webp` -
`portfolio-03.webp`

## Commercial demo safeguards

-   Mark unverified studio details as placeholders.
-   No fake reviews, awards, years of experience, certifications, or
    claims.
-   Keep placeholder business information out of production SEO.
-   Use `noindex` until real client details are supplied.
-   No login, admin, database, payment, live availability, or automated
    messages in this demo.
-   Treat advanced functionality as separately scoped paid work.

## Delivery checklist

-   [ ] Repository audit completed
-   [ ] Asset inventory completed
-   [ ] Beauty-specific identity/content removed
-   [ ] Tattoo studio visual system implemented
-   [ ] Single-page sections completed
-   [ ] Mobile-first animation system completed
-   [ ] Reduced-motion support implemented
-   [ ] All links and CTA tested
-   [ ] Gallery/lightbox tested
-   [ ] Enquiry flow accurately described
-   [ ] Responsive widths checked
-   [ ] Lint/typecheck/tests/build run
-   [ ] Demo-only limitations documented
-   [ ] Final implementation report delivered
