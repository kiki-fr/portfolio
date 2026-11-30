/**
 * Image system.
 *
 * Every image on the site is an `Art` object. While `src` is empty, the
 * <ArtSlot> component renders an art-directed generative placeholder in the
 * chosen `variant`. To use a real image, drop the file in /public/images and
 * set `src: 'images/your-file.jpg'` — nothing else needs to change.
 *
 * Project covers live in src/data/projects.ts.
 */

export type ArtVariant =
  | 'holo' // iridescent foil
  | 'chrome' // liquid silver object
  | 'shard' // fragmented mirror
  | 'mono' // black & white editorial with a cropped glyph
  | 'eye' // abstract optical form
  | 'tiles' // holographic mosaic
  | 'ink' // near-black, grain and a silver line
  | 'portrait' // abstract silhouette

export interface Art {
  /** Path relative to /public, e.g. 'images/hero.jpg'. Empty = placeholder. */
  src?: string
  alt: string
  variant: ArtVariant
  /** Optional large letter used by the 'mono' variant. */
  glyph?: string
}

export const heroArt = {
  chrome: { variant: 'chrome', alt: 'Liquid silver object, editorial still life' },
  eye: { variant: 'eye', alt: 'Close-up of an eye with iridescent reflection' },
} satisfies Record<string, Art>

export const contactArt: Art = { variant: 'holo', alt: 'Holographic surface' }
