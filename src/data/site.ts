/**
 * Global, language-independent configuration.
 * All visible text lives in /src/i18n (one file per language).
 */

export const site = {
  name: 'Karen Iredy',
  wordmark: 'KAREN IREDY',

  /**
   * TODO: add the public contact email. While empty, the site hides every
   * email link instead of showing a fake address, and LinkedIn leads.
   */
  email: '',

  /** Leave href empty to hide a link. */
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/karen-iredy-56553997' },
    { label: 'Instagram', href: '' },
  ],
} as const

export const linkedin = site.socials.find((s) => s.label === 'LinkedIn')?.href ?? ''

/** Top navigation — three destinations. `id` is the anchor, `key` the label in i18n `nav`. */
export const nav = [
  { id: 'work', key: 'work' },
  { id: 'career', key: 'career' },
  { id: 'contact', key: 'contact' },
] as const
