import type { Mode } from "@/lib/look";

/*
 * The small pictures in the search. scripts/search-pictures.ts makes them from the
 * pictures the pages already have, and takes the ones of the free components.
 */

/** How large one is, in pixels. It is twice as wide as its place in the search. */
export const THUMB_SIZE = { width: 480, height: 300 };

/** Its name, and the mode it is in when it has only one. */
export type Thumb = { name: string; mode?: Mode };

export const thumbFile = (name: string, mode: Mode) => `/thumbs/${name}-${mode}.avif`;

/** One view of a screen, such as a card that was declined. The mode is part of the thumb. */
export const viewThumb = (screen: string, view: string) => `${screen}--${view}`;
