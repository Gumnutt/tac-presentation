---
name: TAC presentation
description: A 30-minute slide deck for the TAC Drupal base theme, built the TAC way.
colors:
  electric-blue: "oklch(0.4 0.235 264)"
  bubblegum-pink: "oklch(0.8 0.15 340)"
  hot-magenta: "oklch(0.52 0.225 340)"
  tomato-red: "oklch(0.48 0.19 30)"
  sherbet-yellow: "oklch(0.88 0.16 92)"
  midnight-navy: "oklch(0.23 0.07 270)"
  butter-cream: "oklch(0.95 0.03 90)"
  background: "light-dark(oklch(0.95 0.03 90), oklch(0.23 0.07 270))"
  surface: "light-dark(oklch(0.91 0.045 88), oklch(0.29 0.075 270))"
  foreground: "light-dark(oklch(0.23 0.07 270), oklch(0.95 0.03 90))"
  muted: "light-dark(oklch(0.45 0.05 270), oklch(0.78 0.04 270))"
  primary: "light-dark(oklch(0.4 0.235 264), oklch(0.8 0.15 340))"
  accent: "light-dark(oklch(0.52 0.225 340), oklch(0.88 0.16 92))"
  good: "light-dark(oklch(0.48 0.13 150), oklch(0.82 0.15 150))"
  bad: "light-dark(oklch(0.48 0.19 30), oklch(0.75 0.17 30))"
  code-well: "oklch(0.19 0.06 270)"
  code-paper: "oklch(0.985 0.012 90)"
typography:
  poster-title:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "9em"
    fontWeight: 900
    lineHeight: 0.85
    letterSpacing: "-0.02em"
    fontVariation: "'ROND' 100"
  poster-headline:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "2.8em"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    fontVariation: "'ROND' 100"
  display:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "2.4em"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "1.6em"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "1.05em"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "0.95em"
    fontWeight: 400
    lineHeight: 1.35
  body-card:
    fontFamily: "Allo, system-ui, sans-serif"
    fontSize: "0.8em"
    fontWeight: 400
    lineHeight: 1.35
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.66em"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  inline: "0.3em"
  chrome: "0.75rem"
  chrome-inner: "0.5rem"
  code: "0.6em"
  card: "1.2em"
spacing:
  list: "0.35em"
  card-stack: "0.4em"
  flow: "0.6em"
  content: "0.8em"
  columns: "1.2em"
  card-padding: "0.9em 1.1em"
components:
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card}"
    padding: "0.9em 1.1em"
  card-bad:
    backgroundColor: "color-mix(in oklab, {colors.bad} 14%, {colors.background})"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card}"
    padding: "0.9em 1.1em"
  card-good:
    backgroundColor: "color-mix(in oklab, {colors.good} 14%, {colors.background})"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card}"
    padding: "0.9em 1.1em"
  code-block:
    rounded: "{rounded.code}"
    typography: "{typography.code}"
    padding: "0.7em 0.9em"
  code-title:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    padding: "0.35em 0.9em"
  inline-code:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.inline}"
    padding: "0.05em 0.3em"
  poster-blue:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.bubblegum-pink}"
  poster-magenta:
    backgroundColor: "{colors.hot-magenta}"
    textColor: "{colors.butter-cream}"
  poster-red:
    backgroundColor: "{colors.tomato-red}"
    textColor: "{colors.sherbet-yellow}"
  poster-navy:
    backgroundColor: "{colors.midnight-navy}"
    textColor: "{colors.sherbet-yellow}"
  progress-bar:
    backgroundColor: "{colors.primary}"
    height: "4px"
---

# Design System: TAC presentation

## Overview

**Creative North Star: "The Sticker Sheet"**

The deck is a clean page with stickers on it. Starbursts, flowers, sparkles and rings sit around the edges of every slide, cropped by the window and tinted so they never fight the text. Poster slides turn the whole sheet into one big sticker: a full-bleed colour, chunky rounded Allo type in a second colour, one sparkle in the corner and a starburst bleeding off the bottom right. Content slides calm right down: cream or navy ground, soft flat cards, real code.

The mood is playful, confident and warm. It is fun without being childish, and it earns its confidence by showing real code at a readable size. The decoration is generous but disciplined: it lives behind and beside the content, never on top of it. The deck must never drift towards a corporate template, stock imagery or grey enterprise SaaS.

Everything is sized in units of a centred 16:9 frame, so a slide looks the same on a laptop, a projector and a video recording. Built with custom tags and attributes (`deck-card tone="bad"`), plain CSS in cascade layers and `light-dark()`, the deck is itself a TAC demo.

**Key Characteristics:**
- Two registers: loud full-bleed posters punctuate quiet, readable content slides.
- Seven saturated base colours, each poster a fixed two-colour pairing.
- Sticker shapes (burst, flower, sparkle, ring) as cropped background masks.
- One rounded variable typeface (Allo) for everything except code.
- Headings lead every slide on their own: no label above them.
- Flat by default: depth comes from tinted surfaces, not shadows.
- All dimensions scale with the 16:9 frame; nothing is sized in fixed pixels on a slide.
- Light and dark themes for content slides; posters look the same in both.

## Colors

A warm, saturated sticker palette: seven punchy base inks, mapped onto calm semantic roles that swap between light and dark.

### Primary
- **Electric Blue** (`electric-blue`): the title poster's ground and the light-theme `primary`: h3 titles, list markers, `strong` text and the progress bar fill.
- **Bubblegum Pink** (`bubblegum-pink`): ink on the Electric Blue poster, and the dark-theme `primary`. Also the most common sticker tint on content slides.

### Secondary
- **Hot Magenta** (`hot-magenta`): the statement poster's ground and the light-theme `accent` (flow arrows).
- **Sherbet Yellow** (`sherbet-yellow`): ink on the red and navy posters, the dark-theme `accent`, and the bright small sparkles on content slides.

### Tertiary
- **Tomato Red** (`tomato-red`): the section poster's ground (the live demo) and the light-theme `bad` tone for "what hurts" cards and ring stickers.

### Neutral
- **Butter Cream** (`butter-cream`): the light-theme page and the dark-theme text. Also ink on the Hot Magenta poster.
- **Midnight Navy** (`midnight-navy`): the dark-theme page, the light-theme text, and the closing poster's ground.
- **Surface** (`surface`): a slightly deeper cream or lifted navy for cards, inline code and code title bars.
- **Muted** (`muted`): a desaturated navy-grey for secondary lines (`deck-muted`) and code titles.
- **Border** (foreground at 18% via `color-mix`): hairlines on code blocks and the progress track only.
- **Code Well** (`code-well`): the dark-theme code block background, a step below the navy page so code reads as inset.
- **Code Paper** (`code-paper`): the light-theme code block background, a step above the cream page.

### Named Rules
**The Fixed Pairing Rule.** A poster tone is always its pair: blue with pink, magenta with cream, red with yellow, navy with yellow. Never mix inks across pairs, and never change them by theme.

**The Cards Carry Copy Rule.** Every poster pairing passes AA for small type (blue/pink 5.0:1, magenta/cream 5.4:1, red/yellow 5.0:1, navy/yellow 11.9:1), but a washed-out projector can pull the first three towards 4:1. Body copy on a poster sits on a card in the calm content colours; only headings and short muted lines use the poster ink.

**The sRGB Rule.** Every palette colour stays inside sRGB, so a projector shows what the laptop shows instead of clipping it. Check a new colour's gamut before checking its contrast.

**The Soft Sticker Rule.** On content slides, sticker shapes are the base colour mixed at 22% into the page background (44% for small accent shapes), so text keeps its contrast. Small sparkles far from text may go brighter (yellow at 70%).

## Typography

**Display Font:** Allo (with system-ui, sans-serif), self-hosted variable font from the `allo-font` package
**Body Font:** Allo (with system-ui, sans-serif)
**Mono Font:** Geist Mono (with ui-monospace, monospace)

**Character:** One friendly, rounded sans carries the whole deck, from 9em poster titles with the roundness axis turned fully up to card body copy. Geist Mono is the technical counterweight: code only, plus the slide position in the nav.

All sizes are `em` of the slide's base size, which is 2.05% of the 16:9 frame's width (3% on statement slides).

### Hierarchy
- **Poster Title** (900, 9em, 0.85, `ROND` 100): the one-word title on the blue title poster ("TAC").
- **Poster Headline** (900, 2.8em for h1 / 2em for h2, 0.95, `ROND` 100): headings on any poster, held to 80% of the frame width so they clear the sparkle.
- **Display** (700, 2.4em, 1.1): h1 on content slides.
- **Headline** (700, 1.6em, 1.1): h2, the usual slide heading.
- **Title** (700, 1.05em, 1.1): h3, card and column titles, in `primary` (or `good`/`bad` inside toned cards).
- **Body** (400, 0.95em, 1.35): paragraphs and list items; 0.8em inside cards.
- **Code** (400, 0.66em, 1.5, Geist Mono): code blocks; 0.62em with 1.4 leading for `size="sm"`, 0.8em for `size="lg"`. Code titles match the code at 0.62em. Inline code at 0.88em on a chip: `surface` on the page, the page background inside a card.

### Named Rules
**The Round Is Loud Rule.** Weight 900 with `ROND` 100 belongs to poster headings and the numbers on stickers only. Content slide headings stay at the default weight with normal roundness, so the posters keep their punch.

**The Lead-in Rule.** A bullet's opening phrase is `<b>`: bold, in the text colour. Pink `<strong>` is for real emphasis inside a sentence, and stays rare enough to stand out.

**The Mono Means Machine Rule.** Geist Mono is for code. Never set prose, labels or headings in it.

**The Code Floor Rule.** No code on a slide goes below 0.62em. Code is the evidence: when a snippet does not fit, trim it rather than shrink it.

**The Even Lines Rule.** Headings use `text-wrap: balance`; paragraphs, list items and muted lines use `text-wrap: pretty`, so no slide ends a line on one orphaned word.

## Layout

The stage fills the window; content sits in the largest centred 16:9 frame that fits. `--deck-vw` and `--deck-vh` are 1% of that frame, and every slide dimension derives from them, so the deck is identical on a laptop, a projector and a recording. Background colour and sticker shapes reach the window edges; content never does.

- **Frame padding:** 5 frame-heights top and bottom, 6 frame-widths left and right.
- **Vertical rhythm:** content stacks in a column with a 0.8em gap. Lists use a 0.35em gap.
- **Columns:** `deck-columns` is two equal columns by default, `count="3"` for three, `wide="start"` or `wide="end"` for a 3:2 split, `middle` to centre vertically. Gap 1.2em.
- **Flow diagrams:** `deck-flow` places boxes in a row joined by accent-coloured arrows, gap 0.6em.
- **Slide types:** `default` stacks from the top. `title`, `statement` and `section` centre vertically; `statement` also centres text and raises the base size to 3%. `section` without a tone sits on `surface`.
- **Presenter window:** the slide shrinks to a bordered 16:9 preview (at most 55dvh tall) above notes and a timer, sized in `rem` because it is chrome, not a slide.

- **Phones:** upright (portrait, up to 48rem wide) or sideways (under 30rem tall), the 16:9 frame would shrink text to 8-9px, so each slide becomes a scrolling page instead: 18px base, a 16px side gutter, columns stacked, the token flow vertical, code at 13px or more and wrapped, the sticker at 5rem, the byline in the flow, and speaker notes underneath in a collapsed "Speaker notes" section.

### Named Rules
**The Frame Unit Rule.** Size anything on a slide in `em` or frame units, never `px` or viewport units. Fixed pixels are only for chrome (the 4px progress bar, presenter overlays).

## Elevation & Depth

Flat by default. Slides carry no shadows: depth comes from tinted surfaces (cards one step deeper than the page), soft background stickers, and colour contrast between posters and cards. The only shadow in the system is on the notes overlay (`0 0.5rem 2rem` at 25% black), which floats over the slide during rehearsal. A soft shadow is acceptable where it genuinely helps, such as lifting a demo element, but it is the exception.

### Shadow Vocabulary
- **Overlay** (`box-shadow: 0 0.5rem 2rem oklch(0 0 0 / 0.25)`): the notes overlay toggled with `N`. Presenter chrome only.

### Named Rules
**The Tint Before Shadow Rule.** Before reaching for a shadow, step the surface tint. A card is `surface` on the page; a toned card is its colour at 14% in the page background.

## Shapes

The form language is soft and chunky. Cards have generous rounding (1.2em), code blocks a tighter one (0.6em), inline code a small chip (0.3em). Chrome around the slides (presenter panels, help, messages, the slide nav) uses 0.75rem, and the controls inside it 0.5rem; these are in `rem` because they are not part of the slide. Borders are rare: only code blocks and their title bars use a hairline, at foreground 18%.

The signature shapes are four SVG masks: a 24-point **starburst**, an eight-petal **flower**, a four-point **sparkle** and a thick **ring**. They are painted as single-colour pseudo-elements behind the content and cropped by the window edge (`overflow: clip`). Content slides rotate through three arrangements (`shapes="1"`, `"2"`, `"3"`). Every poster gets one sparkle top right and one large starburst bleeding off the bottom right, 15% darker than the poster colour (navy's is lightened 10% towards its ink instead).

### Named Rules
**The Behind Not On Rule.** Stickers sit behind the content layer and around its edges. They never overlap text at full strength and never carry meaning.

**The One Sparkle Rule.** Each poster has exactly one sparkle, top right, in the poster ink.

## Components

Soft, chunky, calm: big rounded flat blocks, like bento boxes, that make the quiet ground under the loud posters.

### Cards / Containers
- **Corner Style:** generously rounded (1.2em).
- **Background:** `surface`. On posters, cards keep `surface` and `foreground`, so body copy stays readable on any tone.
- **Tones:** `tone="bad"` and `tone="good"` tint the card with `bad` or `good` at 14% in the page background, and colour the h3 to match.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 0.9em by 1.1em, with 0.4em between title and copy. Copy drops to 0.8em.

### Code Blocks
- **Style:** the deck's own Shiki themes (`src/lib/code-themes.mjs`), built from the sticker palette and following the colour scheme, with a 0.6em radius and a hairline border. Dark blocks sit in a well below the navy page; light blocks are paper above the cream page.
- **Token colours:** tags pink (magenta in light), attributes blue, tokens (custom properties) green, strings yellow (amber in light), functions and numbers peach (red in light), comments lavender-grey. Every colour is inside sRGB and clears 4.5:1 on its block.
- **Title bar:** optional (`<CodeBlock title="…">`), Geist Mono at 0.62em in `muted` on `surface`, separated by a hairline.
- **Sizes:** default 0.66em, `sm` 0.62em (the floor, with 1.4 leading), `lg` 0.8em.

### Links and Byline
- **Links:** the surrounding text's colour, underlined (0.07em, offset 0.18em), thicker on hover, a currentColor ring on focus. No link colour of their own: on a poster they take the ink, in a card the title colour.
- **Byline:** `deck-byline`, pinned to the bottom of the title and closing posters: the speaker line in 600, the methodology credit below in 400, both 0.75em in the poster ink.
- **Project link:** `deck-url`, 1.5em at 700 on the closing poster: the one thing to write down.

### Progress Bar
- **Style:** a 4px bar fixed to the bottom of the window, track in the border colour, fill in `primary`.
- **Behaviour:** the fill takes the colour of the most recent poster (magenta, red, or `accent` after navy) and morphs width and colour across slides while the track stays still.

### Slide Nav
- **Style:** a small surface pill, bottom right: previous and next as real links with drawn arrows, and the position ("3 / 16") in Geist Mono, muted. Chrome, so sized in `rem`.
- **Behaviour:** hidden until a mouse moves; it fades after 2.5s still, and stays while hovered or focused, so a projector driven by keyboard or clicker shows only the slide. Touch screens always show it. On phones it is a full-width bottom bar with 48px targets. Hidden in the presenter window.
- **Click zones:** clicking a slide goes forward, or back on its left third. Links, code, notes, the live alert and selected text keep their own clicks. Off on phones, where a slide scrolls.

### Navigation and Motion
- **Transitions:** each slide is a page; cross-document View Transitions slide the page 6% in the direction of travel over 420ms with `cubic-bezier(0.2, 0.8, 0.2, 1)`. The first heading morphs between slides.
- **Reduced motion:** a 150ms cross-fade, no travel; interface transitions drop to 0ms.

### Sticker (signature)
A numbered starburst for a set of slides: `<deck-sticker tone="blue" aria-hidden="true">1</deck-sticker>`. It takes a poster pairing (blue/pink, magenta/cream, red/yellow), a cream die-cut edge, round Allo at 900 and a slight turn (-8deg, 7deg, -3deg by tone). It sits top right, near the top edge, about 12 frame-widths across, and may overlap the empty corner of a card or code block but never its text. The slide's background shapes step aside so it is the only sticker. Used once per slide, on the three standards (slides 3 to 5).

### Live Alert
The alert walkthrough slide (slide 13) renders a real `tac-alert` (`src/components/LiveAlert.astro`) with the CSS the slide shows, stepping through info, warning and error every 2.2s; with Reduce Motion it holds on error. Level colours clear 4.5:1 on their own tint in both themes. It is a demonstration, so it has no `role="alert"`.

### Card Titles
A card's title is one heading level below the slide's: `h3` under a slide `h2`, `h2` under a statement `h1` (the platform slide). Both look the same: 1.05em in `primary`, or `good`/`bad` in a toned card.

### 404 Page
`/99/` and any other missing page is a navy/yellow poster: "No slide here.", the deck's range, and links to slide 1 and the last slide. It has no slide chrome (`chrome={false}` on the layout).

### Poster Slide (signature)
A full-bleed tone with its fixed ink, Allo at 900 with `ROND` 100, one sparkle top right and a cropped starburst bottom right. Used for the title, the central statement, the live demo section and the wrap-up. The title and wrap-up are both blue/pink, so the talk opens and closes on the same poster.

## Do's and Don'ts

### Do:
- **Do** keep body copy on posters inside cards; poster ink is for headings and short muted lines.
- **Do** use a poster tone only with its fixed pairing: blue/pink, magenta/cream, red/yellow, navy/yellow.
- **Do** size slide content in `em` or frame units so it scales with the 16:9 frame.
- **Do** trim a code snippet to fit at 0.62em or larger, rather than shrinking it.
- **Do** tint sticker shapes into the background (22% on content slides) and keep them behind and around the content.
- **Do** step the surface tint before adding a shadow.
- **Do** keep exactly one named heading per slide so the view transition runs.
- **Do** express new variants as attributes on custom tags (`tone="good"`, `size="lg"`), not classes.

### Don't:
- **Don't** drift towards a corporate template, stock imagery or grey enterprise SaaS.
- **Don't** use weight 900 or `ROND` 100 outside poster headings and sticker numbers.
- **Don't** put more than one sticker on a slide, or let it cover text.
- **Don't** set prose or headings in Geist Mono.
- **Don't** put a label, kicker or eyebrow above a heading. The heading carries the slide; a section signpost belongs in the heading's own words or nowhere.
- **Don't** bring in a stock code theme; extend `src/lib/code-themes.mjs` from the palette instead.
- **Don't** let stickers overlap text at full strength, or add a second sparkle to a poster.
- **Don't** change poster colours between light and dark themes.
- **Don't** size anything on a slide in `px` or viewport units.
