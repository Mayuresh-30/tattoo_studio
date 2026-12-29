# AGENTS.md --- Project Instructions for Coding Agents

## Project intent

This repository is being adapted from a Beauty Parlour website into a
separate premium Tattoo Studio single-page demo. Treat it as a sales
prototype, not a production business platform.

## Before editing

1.  Inspect the repository and understand its actual architecture.
2.  Read `agent.md` for the product plan and implementation
    expectations.
3.  Inspect package scripts, lockfile, dependencies, source files, and
    all assets.
4.  Do not assume file names, component structure, or asset paths.
5.  Identify existing functionality that can be reused safely.

## Engineering rules

-   Preserve the existing framework, language, build tool, and package
    manager.
-   Prefer small, maintainable components and typed centralized content.
-   Reuse generic primitives when sound; remove or rename
    beauty-specific components.
-   Avoid unnecessary dependencies and overengineering.
-   Do not hardcode secrets, private contact details, or client-specific
    data.
-   Do not copy the Beauty Parlour demo's name, logo, phone, social
    links, map URL, or business information.
-   Do not invent asset filenames. Use only files that actually exist.
-   Do not fetch random remote images as substitutes for user-supplied
    local assets.
-   Keep forms honest: no fake submission or booking success.
-   Do not claim real-time availability, payments, or automated messages
    unless genuinely implemented.

## Design requirements

-   Premium tattoo studio / editorial art-gallery feel.
-   Mobile-first, with desktop refinement.
-   Dark, restrained palette with readable contrast.
-   Typography should be expressive but legible.
-   Tattoo artwork should dominate the visual storytelling.
-   Avoid generic beauty-template styling, excessive glow, cliché
    decoration, and clutter.

## Motion and performance

-   Prefer transform and opacity animations.
-   Respect `prefers-reduced-motion`.
-   Never hide essential content until an animation completes.
-   Avoid scroll-jacking, continuous heavy parallax, and expensive
    scroll handlers.
-   Ensure touch devices do not depend on hover.
-   Reserve image dimensions/aspect ratios to prevent layout shift.
-   Keep motion subtle enough to remain smooth on mobile devices.

## Accessibility

-   Use semantic HTML and logical heading order.
-   Provide labels for form controls.
-   Ensure keyboard access and visible focus states.
-   Ensure mobile navigation can be opened and closed accessibly.
-   Give meaningful images useful alt text.
-   If implementing a modal/lightbox, support Escape and sensible focus
    behavior.
-   Maintain readable contrast and touch-friendly controls.

## Verification

Run the scripts that actually exist in `package.json`: - lint -
typecheck - tests - production build

Do not claim a check passed unless it was executed. Fix regressions
introduced by your changes and report blockers honestly.

## Scope limits

Do not build a full business management platform. Unless explicitly
requested, do not add: - Authentication - Admin dashboard - Database -
Live slot availability - Payment gateway - Automated SMS/WhatsApp
reminders - Multi-branch support

Document any feature that is only a visual demo or requires a
backend/integration.

## Final response

Report: - Summary of completed work - Main files changed - Assets
used/missing - Actual verification commands and results - Demo-only
functionality and limitations - Remaining recommendations
