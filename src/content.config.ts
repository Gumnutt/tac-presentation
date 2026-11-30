import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Each MDX file in src/slides is one slide, ordered by filename.
// The slide type is `type`, not `layout`: MDX reserves `layout` frontmatter
// for importing a layout component.
const slides = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/slides" }),
  schema: z.object({
    type: z.enum(["default", "title", "statement", "section"]).default("default"),
    // A poster colour for title, statement and section slides.
    tone: z.enum(["blue", "magenta", "red", "navy"]).optional(),
    minutes: z.number().optional(),
    label: z.string().optional(),
  }),
});

export const collections = { slides };
