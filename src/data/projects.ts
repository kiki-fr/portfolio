import type { Art } from './art'

/**
 * BRANDS — one source of truth for WORK (visual portfolio) and CAREER (timeline).
 * Structure lives here; every text (role, descriptions, lists) lives in
 * i18n `projects[slug]`, one entry per language.
 *
 * Facts only: periods, roles and highlights come from Karen's documented
 * experience. Never add a metric, award or press mention that isn't verified.
 *
 * IMAGES: every brand currently uses an abstract, art-directed cover (no
 * `src`). To show real photography, drop files in /public/images/work/<slug>/
 * and set `src` on `cover` (and add `gallery` items). See README §3.
 */

export interface YearMonth {
  y: number
  /** 1–12. Shown as a short month name when present. */
  m?: number
}

export interface Brand {
  slug: string
  name: string
  /** Chapter number in CAREER (chronological). */
  chapter: string
  start: YearMonth
  /** null = ongoing */
  end: YearMonth | null
  cover: Art
  /** Extra images for the project view. Leave empty until real images exist. */
  gallery: Art[]
  /** Footprint in the WORK composition. */
  tile: 'xl' | 'tall' | 'sq' | 'sm' | 'wide'
  /** How the CAREER chapter is composed. */
  layout: 'left' | 'right' | 'wide'
}

/** CAREER order — chronological, as numbered by Karen. */
export const brands: Brand[] = [
  {
    slug: 'cleare-maddicen',
    name: 'Cleare Maddicen',
    chapter: '01',
    start: { y: 2015 },
    end: { y: 2017 },
    cover: { variant: 'holo', alt: 'Cleare Maddicen — abstract iridescent cover' },
    gallery: [],
    tile: 'xl',
    layout: 'left',
  },
  {
    slug: 'asteria',
    name: 'Asteria',
    chapter: '02',
    start: { y: 2016 },
    end: { y: 2018 },
    cover: { variant: 'shard', alt: 'Asteria — abstract cover of faceted, crystal-like shards' },
    gallery: [],
    tile: 'tall',
    layout: 'right',
  },
  {
    slug: 'femedivo',
    name: 'FEMEDIVO',
    chapter: '03',
    start: { y: 2021 },
    end: { y: 2023 },
    cover: { variant: 'eye', alt: 'FEMEDIVO — abstract cover, a disc in motion' },
    gallery: [],
    tile: 'wide',
    layout: 'wide',
  },
  {
    slug: 'divyne-and-co',
    name: 'Divyne & Co.',
    chapter: '04',
    start: { y: 2021, m: 5 },
    end: null,
    cover: { variant: 'mono', glyph: '&', alt: 'Divyne & Co. — typographic cover, an ampersand' },
    gallery: [],
    tile: 'sq',
    layout: 'left',
  },
  {
    slug: 'petite-praline',
    name: 'Petite Praline',
    chapter: '05',
    start: { y: 2025, m: 12 },
    end: null,
    cover: { variant: 'chrome', alt: 'Petite Praline — abstract cover, a liquid caramel-like form' },
    gallery: [],
    tile: 'sm',
    layout: 'right',
  },
]

/** WORK order — curated, not chronological. */
export const workOrder = ['cleare-maddicen', 'asteria', 'divyne-and-co', 'petite-praline', 'femedivo'] as const

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug)

/** "2015 — 2017", "May 2021 — Present" in the visitor's language. */
export function formatPeriod(b: Pick<Brand, 'start' | 'end'>, lang: string, present: string) {
  const fmt = ({ y, m }: YearMonth) =>
    m ? new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(new Date(y, m - 1, 1)) : String(y)
  return `${fmt(b.start)} — ${b.end ? fmt(b.end) : present}`
}

/** Compact years for the timeline index: "2015–17", or "2021 →" while ongoing. */
export function shortYears(b: Pick<Brand, 'start' | 'end'>) {
  return b.end ? `${b.start.y}–${String(b.end.y).slice(2)}` : `${b.start.y} →`
}

/** Secondary CAREER entries (Community & collaborations). Text in i18n `career.community.items`. */
export const community = [{ slug: 'latinasxeuropa', name: 'LatinasXEuropa', start: { y: 2026, m: 1 }, end: null }] as const
