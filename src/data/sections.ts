/**
 * Page architecture, in order. `nav` = which top-menu item is active while
 * this section is on screen; `num` = the folio number shown in the margins.
 * Names come from i18n `sections`.
 *
 * ENTRY (portal) → COVER (index) → POINT OF VIEW (intro)
 * → 01 WORK → 02 CAREER → 03 CONTACT
 */
export const sections = [
  { id: 'index', nav: '', num: '00' },
  { id: 'intro', nav: '', num: '00' },
  { id: 'work', nav: 'work', num: '01' },
  { id: 'career', nav: 'career', num: '02' },
  { id: 'contact', nav: 'contact', num: '03' },
] as const

export type SectionId = (typeof sections)[number]['id']
export const sectionIds = sections.map((s) => s.id)
export const sectionToNav: Record<string, string> = Object.fromEntries(sections.map((s) => [s.id, s.nav]))
export const sectionNumber = (id: SectionId) => sections.find((s) => s.id === id)?.num ?? '00'
/** Number of destinations (the last folio number). */
export const destinations = sections[sections.length - 1].num
