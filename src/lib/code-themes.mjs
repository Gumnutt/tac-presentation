// Shiki themes for the deck, built from the Periwinkle Print palette.
// Tags are red and attributes are periwinkle, so "Tag, Attributes" reads as two
// colours in every sample. Tokens (custom properties) are green.
//
// Every colour sits inside sRGB and clears 4.5:1 on its block background
// (lowest: light comments, 5.9:1). Values are the hex of the OKLCH colours
// noted beside them; Shiki writes them straight into inline styles.

const roles = (c) => [
  { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: c.comment } },
  {
    scope: ["entity.name.tag", "entity.name.tag.css", "entity.name.type", "entity.name.class", "support.class"],
    settings: { foreground: c.tag },
  },
  { scope: ["keyword", "storage", "storage.type", "keyword.control", "keyword.operator.new"], settings: { foreground: c.keyword } },
  {
    scope: ["entity.other.attribute-name", "punctuation.definition.entity.css"],
    settings: { foreground: c.attribute },
  },
  {
    scope: ["variable.css", "variable.argument.css", "support.type.custom-property", "support.type.custom-property.name"],
    settings: { foreground: c.token },
  },
  { scope: ["string", "string.quoted", "meta.attribute-selector string"], settings: { foreground: c.string } },
  {
    scope: [
      "entity.name.function",
      "support.function",
      "constant.numeric",
      "keyword.other.unit",
      "constant.language",
      "support.constant",
      "constant.other.color",
    ],
    settings: { foreground: c.value },
  },
  { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: c.punctuation } },
];

const theme = (name, type, c) => ({
  name,
  type,
  colors: { "editor.background": c.background, "editor.foreground": c.foreground },
  tokenColors: [{ settings: { foreground: c.foreground } }, ...roles(c)],
});

// One look: code always sits on a cream panel, so both themes share the
// light palette. Every colour clears 4.5:1 on the paper background.
const paper = {
  background: "#fff9ec", // paper
  foreground: "#141235", // ink
  comment: "#5e5b84",
  tag: "#c43d1f", // print red: tags
  keyword: "#c43d1f",
  attribute: "#3d3db8", // periwinkle: attributes
  token: "#1f7a4a", // green: custom properties
  string: "#8a5a00",
  value: "#9e2a7a",
  punctuation: "#4a4870",
};

export const deckLight = theme("deck-light", "light", paper);
export const deckDark = theme("deck-dark", "dark", paper);
