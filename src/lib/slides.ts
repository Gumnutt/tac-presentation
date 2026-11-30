import { getCollection } from "astro:content";

/** All slides, in filename order. Slide n (1-based) lives at /n/. */
export async function getSlides() {
  return (await getCollection("slides")).sort((a, b) => a.id.localeCompare(b.id));
}

/** The URL of slide n (1-based). */
export const slideUrl = (n: number) => `/${n}/`;
