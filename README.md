# TAC presentation

An Astro slide deck for the 30-minute TAC talk.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

## Edit slides

Each `.mdx` file in `src/slides/` is one slide, ordered by filename, and each
slide is its own page: slide 1 is `/1/`, slide 12 is `/12/`. Add, remove or
reorder slides by adding, deleting or renaming files (`01-`, `02-`, ...).
Frontmatter is checked against the schema in `src/content.config.ts`.

```mdx
---
type: default        # default | title | statement | section
tone: blue           # optional poster colour: blue | magenta | red | navy
minutes: 2           # time budget, shown in presenter view
label: Short name    # shown in presenter view
---

## Heading

<deck-columns middle>

- Normal **Markdown** works here.

<CodeBlock title="file.css" size="sm">

```css
tac-alert { … }
```

</CodeBlock>

</deck-columns>

<Notes>

- Speaker notes, in Markdown.

</Notes>
```

The key is `type`, not `layout`: MDX reserves `layout` frontmatter for importing
a layout component.

MDX needs a blank line after an opening tag and before a closing tag, or the
Markdown inside it is not parsed. Plain fenced code blocks need no wrapper;
use `<CodeBlock>` only for a title bar or a size. `CodeBlock` and `Notes` are
available in every slide without an import.

The deck uses TAC's own approach: custom tags, with attributes for variants.

| Tag | Attributes |
| --- | --- |
| `deck-columns` | `count="3"`, `middle` (centre vertically), `wide="start"` or `wide="end"` |
| `deck-stack` | none: stacks blocks in one column |
| `deck-flow` | boxes joined by `<deck-flow-arrow aria-hidden="true">→</deck-flow-arrow>` |
| `deck-card` | `tone="good"` or `tone="bad"` |
| `deck-muted` | none |
| `deck-byline` | none: speaker and credit, pinned to the bottom of a title poster |
| `deck-url` | none: the large project link on the closing slide |
| `deck-sticker` | `tone="blue"`, `"magenta"` or `"red"`; holds a number. One per slide, with `aria-hidden="true"` |
| `CodeBlock` | `title`, `size="sm"` or `size="lg"` |
| `LiveAlert` | none: a live `tac-alert` styled by the alert walkthrough slide's CSS |

Start a bullet with `<b>Lead-in.</b>`, not `**Lead-in.**`: `<b>` stays in the
text colour, and pink `**strong**` is kept for real emphasis.

Avoid HTML's legacy presentational attributes (`align`, `valign`, `bgcolor`)
as attribute names: browsers still apply them.

## Look

`tone` turns a title, statement or section slide into a poster: a full-bleed
colour with rounded display type and a sparkle. Each tone is a fixed pairing
(blue/pink, magenta/cream, red/yellow, navy/yellow) and looks the same in
light and dark mode. Cards and code on a poster keep the calm content colours,
so keep body copy in cards. The progress bar takes the colour of the most
recent poster.

Type is [Allo](https://allo.joshpuckett.me) (SIL Open Font License), installed
from npm as `allo-font` and self-hosted. Code uses Geist Mono,
which still loads from Google Fonts.

## Transitions

Moving between slides is a normal page navigation, animated by cross-document
View Transitions (`@view-transition { navigation: auto; }`). Each slide's
first heading morphs into the next slide's, the progress bar stays
put while its fill grows, and the rest slides in the direction of travel. With
Reduce Motion on, it becomes a short cross-fade. Browsers without
cross-document View Transitions just load the next page. Each page prefetches
its neighbours, so the next slide is ready.

To morph something else between slides, give it a `view-transition-name` in
`src/layouts/Deck.astro`. A name must be unique on the page, or the browser
skips the transition.

Theme, the notes toggle and the presenter timer survive page loads in
`sessionStorage`, per tab. Changing the theme in one window changes it in the
other too, so the presenter window and the projector always match. An inline script in `<head>` applies them before
first paint.

## Browsing without a keyboard

Moving the mouse shows a small nav at the bottom right (previous, position,
next); it fades when the mouse stops, so it stays off the projector. Clicking a
slide goes forward, or back on its left third. On a phone each slide reads as a
scrolling page, with the speaker notes underneath and a nav bar along the
bottom.

## Presenting

| Key | Action |
| --- | --- |
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `P` | Open the presenter window (notes, timer, time budget). It stays in sync with the main window. If the browser blocks it, a message says so: allow pop-ups and press `P` again. |
| `N` | Toggle notes on the main window |
| `T` | Cycle theme: dark, light, system |
| `?` | Show key help (`Esc` closes it) |

For full screen, use the browser's own: `⌃⌘F` on a Mac, `F11` elsewhere. It
stays on between slides. The page Fullscreen API (the old `F` key) ends on
every navigation, so the deck no longer uses it.

Old hash links still work: `/#12` forwards to `/12/`. A slide number that does not exist, such as `/99/`,
shows a 404 poster with links back to the first and last slides.
