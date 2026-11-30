# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** attendees at a Drupal or front-end meetup. A small, informal, mixed room: Drupal developers and themers, plus some site builders. They are deciding whether TAC is worth trying on their next project.
- **Presenter:** the speaker, who drives the deck from a laptop with a separate presenter window (notes, timer, per-slide time budget) and switches to a live DDEV demo partway through.
- **Later viewers:** people watching the recording or stream, and people clicking through the published deck on their own, without the speaker's narration.
- **Organisers:** receive the deck as a link before the event.

## Product Purpose

A 30-minute talk, delivered as a web slide deck, that sells the TAC (Tag, Attributes, Classes) methodology. The methodology is the product. The TAC Drupal 11 base theme is the proof that it scales, and a bonus for anyone on Drupal. The talk runs in two parts: first the methodology on its own (tag, then attributes, then classes), in any stack, with the common objections answered; then the Drupal 11 base theme as evidence that the method holds up in a real design system (token layers, the style API, cascade layers), ending with a sub-theme built live.

Success means:

1. The Tag, Attributes, Classes methodology sticks. People write their next component this way, in any stack.
2. Drupal people install TAC (`composer require 'drupal/tac:^1.0@beta'`) and try it on a project.
3. The talk shows the presenter's agency's front-end and accessibility expertise.

## Positioning

The narrative: the web is having an identity crisis. Tools and frameworks multiplied while HTML and CSS quietly shipped what we used to need them for. TAC is a way to use the platform as designed.

The deck practises what it preaches. It is built the TAC way: custom tags with attributes for variants (`deck-columns`, `deck-card tone="bad"`), plain CSS, and web platform features (cross-document View Transitions, `light-dark()`). The medium is evidence for the message: the web platform is the framework.

## Operating Context

- Shown on a venue projector; legibility from the back of a meetup room matters.
- Recorded or streamed, so slides must also read in a small video frame.
- Published online afterwards, so slides and their structure must make sense without the speaker.
- Shared as a link with organisers ahead of time.
- Presented with browser fullscreen, keyboard navigation and a synced presenter window. The live demo (slide 14) leaves the deck for a DDEV site and editor, with a pre-built theme and screenshots as a fallback.

## Capabilities and Constraints

- Astro static site with MDX. One `.mdx` file per slide in `src/slides/`, one page per slide (`/1/`, `/2/`, ...), frontmatter checked by `src/content.config.ts`.
- Slide `type`: `default`, `title`, `statement`, `section`. Optional poster `tone`: `blue`, `magenta`, `red`, `navy`.
- Speaker notes via `<Notes>`, a time budget (`minutes`) and a `label` per slide for presenter view.
- Keyboard controls, presenter window, notes toggle, theme cycle (dark, light, system), all persisted per tab in `sessionStorage`.
- Cross-document View Transitions between slides, with a cross-fade under Reduce Motion and plain navigation where unsupported.
- Content describes real TAC facts: 33 stable components in Storybook, a documented public API (`docs/PUBLIC-API.md`) with a deprecation policy, Standard 9 accessibility rules, theme settings for colours, spacing, roundness and typography with a live WCAG AA contrast summary.

## Brand Commitments

- Methodology credit: TAC was coined by Jordan Brennan; this theme adapts it for Drupal SDC. The credit must stay visible on the slides, not only in speaker notes.
- Speaker: Brynn Briedis, Pragma. Shown on the title and closing slides.
- Project home: https://www.drupal.org/project/tac. Docs live in the project's `docs/` folder on git.drupalcode.org (1.x branch).
- Voice: see `VOICE.md`. Opinionated, direct to "you", one pop-culture wink at most per slide, claims backed by code.
- Australian English spelling.

## Evidence on Hand

- Real code comparisons (classes vs tag and attributes) in the slides.
- The live demo and its backup theme and screenshots.
- Docs referenced from the deck: `SUBTHEMING.md`, `PUBLIC-API.md`, `STYLE-GUIDE.md`, and Storybook.
- No testimonials, adoption numbers or case studies exist. Do not invent them.

## Product Principles

1. **The deck is a TAC demo.** Build it with the methodology it argues for; avoid anything that contradicts the talk (class sprawl, a build-heavy toolchain for its own sake).
2. **Readable at a distance and on video.** Every slide must work on a projector, in a recording and in a browser tab.
3. **Stands alone online.** Structure and wording must carry the argument for someone without the speaker.
4. **Show, then tell.** Lead with real code and real settings, not claims.
5. **Accessibility is visible, not assumed.** The talk sells accessibility as part of the methodology, so the deck itself must hold up to that standard.

## Accessibility & Inclusion

- WCAG 2.2 AA as the floor, matching the claims TAC makes.
- Full keyboard operation, Reduce Motion respected, light and dark themes.
- Contrast must hold on a washed-out projector and in compressed video, not only on a laptop screen.
