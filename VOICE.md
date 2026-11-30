# Voice

A developer who watched the web lose itself in tools and frameworks, and noticed that HTML and CSS got good in the meantime. Talking straight to you, with a pop-culture wink.

The story under every slide: the web is having an identity crisis. The way out is not another tool. It is the platform, used well.

## The five rules

1. **Talk to "you".** Address the developer in the seat. Use "we" only for the people who built TAC ("we built it into Drupal").
2. **Have an opinion.** State it flat, with no "arguably" and no "it depends". Back each opinion with code or a fact on the same slide or the next one. Criticise practices, never people: "Utility classes were a mistake", never "Tailwind users are wrong".
3. **Five winks per deck, one per slide at most.** At the cap, remove a wink before you add one. The current two, with three spare:
   - "Style API": "One token to rule them all" (Lord of the Rings)
   - "Live demo": "What could possibly go wrong?" (meme)

   The other slides get none. Use references the room knows (Shrek, Lord of the Rings, Star Wars, The Simpsons, well-worn memes). Put the wink in a heading or a card title, not in the explanation. Never explain the joke.
4. **Slides are fragments, notes are sentences.**
   - Slide text: headline style, up to 8 words per line, up to 4 bullets or cards. Let the code do the talking.
   - Speaker notes: short full sentences in Simplified Technical English (STE100) style: active voice, no semicolons, no phrasal verbs, up to 20 words each.
5. **Exaggerate feelings, never facts.** A joke can overstate the pain. It cannot overstate a number, a feature or a claim about TAC.

## House style

- Australian English. Code keeps its own spelling (`color`).
- No em dashes. Split the sentence instead.
- No marketing adjectives: seamless, powerful, robust, effortless.
- "Custom tag" means a styled tag with no JavaScript. "Custom element" means a tag defined with `customElements.define`. Do not swap them.
- Credit Jordan Brennan for the methodology wherever the methodology is introduced.

## Examples

| Rule | Off voice | On voice |
|---|---|---|
| Opinion | "Drupal themes are hard to maintain" | "Your theme didn't rot. Your toolchain did." |
| Wink | "Build pipelines" | "npm install and pray" |
| Fragments | "Check for a native element before writing any CSS." | "Native element first. Always." |
| Practices, not people | "Tailwind users cram everything into class" | "Utility classes moved the stylesheet into the markup. That was a mistake." |
| Feelings, not facts | "Twenty classes, zero meaning." | "So many classes. Zero meaning." |
| "You" | "The theme breaks when the toolchain ages." | "You didn't touch the CSS. The build broke anyway." |

## Checklist for every slide

- [ ] Does it speak to "you"?
- [ ] Is there a clear opinion, backed by code or a fact nearby?
- [ ] Is there one wink at most, kept out of the explanation, and no more than five in the deck?
- [ ] Is the slide text in fragments, up to 8 words per line?
- [ ] Are the notes STE-clean?
- [ ] Is every number and claim exact?
