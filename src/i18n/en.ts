/**
 * ENGLISH — the source dictionary.
 * Every visible text on the site lives here. Other languages (es, nl, de, fr)
 * have exactly the same shape. To edit copy, edit it here and in each language.
 *
 * Facts rule: periods, roles, highlights and press come from Karen's documented
 * experience. Don't add metrics, clients or outcomes that aren't verified.
 */

/** Text for one brand / project (see src/data/projects.ts). */
interface ProjectText {
  /** Optional line under the name, e.g. the full name of an institution. */
  subtitle?: string
  category: string
  role: string
  /** One line for the WORK grid. */
  short: string
  /** Two or three sentences for the CAREER chapter and the project view. */
  intro: string
  /** What I built / was responsible for. */
  built: string[]
  /** Verified achievements only. Empty when there is nothing documented. */
  highlights: string[]
  /** Why this chapter matters, in one line. */
  takeaway: string
}

export const en = {
  meta: {
    title: 'Karen Iredy — Brand & Creative Project Lead',
    description:
      'Karen Iredy builds, develops and directs brands — for companies, products and people. Brand building, creative direction, brand development and personal branding, from first idea to execution.',
  },

  common: {
    role: 'Brand & Creative Project Lead',
    expertise: ['Brand Building', 'Creative Direction', 'Brand Development', 'Personal Branding'],
    location: 'Based in Europe · Working internationally',
    issue: 'Vol. 02',
    present: 'Present',
    current: 'Current',
  },

  nav: {
    work: 'Work',
    career: 'Career',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    language: 'Language',
    backToTop: 'back to top',
    primary: 'Primary',
  },

  /** Names shown in the margin rail and section folios. */
  sections: {
    index: 'Cover',
    intro: 'Point of view',
    work: 'Selected work',
    career: 'Career',
    contact: 'Contact',
  },

  cursor: { open: 'Open', talk: "Let's talk", jump: 'Go' },

  hero: {
    srTitle: 'I build brands, from idea to reality.',
    l1: 'I build',
    l2: 'brands,',
    /** l3 is the glitching giant line; the second part is drawn hollow — the idea before it exists. */
    l3: 'from',
    l3hollow: 'idea',
    l4serif: 'to',
    l4: 'reality.',
    fig: 'Fig. 01 — Liquid silver, study',
    tag: ['Brands built since 2015', 'Idea → market — Nº 001'],
    ctaWork: 'See the work',
    ctaCareer: 'Explore the career',
    index: 'Index ↓',
  },

  intro: {
    marquee: ['Brand building', 'Creative direction', 'Brand development', 'Personal branding'],
    titleA: 'Since 2015,',
    titleB: 'brands taken from idea to market.',
    /** Statement split in segments; `note` adds a footnote marker after the segment. */
    statement: [
      { text: 'I build, develop and direct' },
      { text: 'brands', note: 1 },
      { text: '— for companies,' },
      { text: 'products', note: 2 },
      { text: 'and' },
      { text: 'people', note: 3 },
      { text: '— from the first idea to the day they go out into the world.' },
    ],
    footnotes: [
      { k: 'Brands', v: 'Concept, positioning, identity, narrative and commercial development. The whole brand, not only how it looks.' },
      { k: 'Products', v: 'Handbags, fine jewellery, journals and workbooks, a gourmet spread — designed, sourced, produced and sold.' },
      { k: 'People', v: 'Personal branding: brand building applied to one person, so that identity, expertise and ambition read as one.' },
    ],
  },

  work: {
    titleA: 'Selected',
    titleB: 'work',
    note: 'Five brands I founded, co-created or directed — each one taken from an idea to something real.',
    count: 'brands',
    open: 'Open the project',
    drawer: {
      role: 'Role',
      period: 'Period',
      built: 'What I built',
      highlights: 'Highlights',
      chapter: 'Read the chapter in Career',
      next: 'Next project',
      foot: 'Building something in a similar territory?',
      cta: 'Get in touch',
      close: 'Close project',
    },
  },

  /** Text for each brand, keyed by slug (see src/data/projects.ts). */
  projects: {
    'cleare-maddicen': {
      category: 'Handbags · Brand building',
      role: 'Founder & Designer',
      short: 'A colour-driven handbag brand, taken from concept to a commercial project with international reach.',
      intro:
        'A colour-driven handbag brand, developed from a concept into a commercial project with international reach. I built the brand concept, the product, the visual identity and the business around it.',
      built: [
        'Brand concept & identity',
        'Product design & development',
        'Creative direction',
        'Product positioning',
        'Commercial development',
        'Retail & wholesale relationships',
        'Collaborations',
        'Brand communication',
      ],
      highlights: [
        'Expanded into several markets across the Americas.',
        'Presented at a Silicon Valley entrepreneurship event.',
        'Press: InStyle, Scarlette Magazine, Univisión, Arriba Corazones, El Mural.',
        'Limited-edition collaboration with leather house Fernando Cuadra.',
        'Part of the profits went to shelters and to people needing medical support.',
      ],
      takeaway: 'The whole arc in one brand: idea, product, positioning, market.',
    },
    asteria: {
      category: 'Fine jewellery · Product design',
      role: 'Founder & Designer',
      short: 'Made-to-order fine jewellery in gold, silver and gemstones — with a conceptual, sculptural side.',
      intro:
        'A jewellery brand exploring design, materials and the contemporary accessory. I developed made-to-order fine jewellery in gold, silver and gemstones, then moved towards more conceptual, sculptural pieces.',
      built: [
        'Brand development',
        'Product design',
        'Creative direction',
        'Trend identification',
        'Material sourcing',
        'Product development',
        'Conceptual design',
        'Brand positioning',
      ],
      highlights: [
        'Read the 2017–2018 choker trend early: a leather and Swarovski crystal choker that gained recognition during that cycle.',
        'Sculptural pieces in Italian leather, sourced through a partnership with Fernando Cuadra.',
      ],
      takeaway: 'Brand development as material research: trend, material, form.',
    },
    femedivo: {
      subtitle: 'Mexican Disc Golf Federation',
      category: 'Institutional brand · Communication',
      role: 'Communications Director',
      short: 'Visual identity and communication strategy for the Mexican Disc Golf Federation.',
      intro:
        'Brand thinking applied to a sports institution. I developed the federation’s visual identity and communication strategy, and kept its national and international communications consistent.',
      built: [
        'Visual communication',
        'Institutional branding',
        'Communication strategy',
        'Social media',
        'Campaign development',
        'National & international communications',
        'Visual consistency & content direction',
      ],
      highlights: [],
      takeaway: 'The same rigour, applied to an institution and a sport.',
    },
    'divyne-and-co': {
      category: 'Educational ecosystem · Product',
      role: 'Co-creator — Educational Product & Brand Development',
      short: 'An educational and personal-transformation ecosystem of journals, workbooks, methods and learning experiences.',
      intro:
        'An educational and personal-transformation ecosystem, built through products, content and learning experiences. I co-developed its journals, workbooks, methodologies and workshops.',
      built: [
        'Concept development',
        'Educational product development',
        'Content development',
        'Brand development',
        'Creative direction',
        'Product architecture',
        'Learning experience development',
        'Workshops & educational experiences',
      ],
      highlights: [],
      takeaway: 'Knowledge turned into products, experiences and a brand ecosystem.',
    },
    'petite-praline': {
      category: 'Gourmet product · Brand building',
      role: 'Co-founder & Brand Director',
      short: 'A handcrafted premium hazelnut and caramel spread, inspired by French and Greek culinary culture.',
      intro:
        'A handcrafted premium hazelnut and caramel spread inspired by French and Greek culinary culture. I co-developed the product and the brand — from packaging and positioning to production and sales.',
      built: [
        'Product concept',
        'Brand development',
        'Packaging',
        'Product positioning',
        'Creative direction',
        'Production planning',
        'Quality control',
        'Sales & retail relationships',
        'Brand communication',
      ],
      highlights: ['Around 50–100 units sold per month in its first year, through direct customers, local markets and retail partners.'],
      takeaway: 'A small brand where every decision is visible: product, pack, shelf.',
    },
  } as Record<string, ProjectText>,

  career: {
    aside: '2015 — Present',
    titleA: 'A career in',
    titleB: 'building brands.',
    lede: 'Ideas, businesses and brands brought to life.',
    intro:
      'Each chapter began as an idea and became a brand: a product on a shelf, an institution with a voice, an ecosystem people learn from. I now apply the same method to people — personal branding is brand building, applied to one individual.',
    navLabel: 'Career chapters',
    hint: 'Scroll, or pick a chapter',
    chapter: 'Chapter',
    built: 'What I built',
    highlights: 'Highlights',
    open: 'View the project',
    community: {
      label: 'Community & collaborations',
      short: 'Community',
      items: [{ role: 'Brand Ambassador' }],
    },
    next: {
      label: 'Next chapter',
      short: 'Next',
      title: 'A brand with your name on it.',
      text: 'I work with founders, creatives, entrepreneurs and experts who want to build a distinctive brand — for a business or for themselves. Same method: identity, positioning, narrative, visual direction and an ecosystem that holds together.',
      cta: 'Start a conversation',
    },
  },

  contact: {
    titleA: 'What are',
    titleASerif: 'you',
    titleB: 'building',
    lede: 'A brand, a product, a creative project — or the brand that is you. Tell me where it is now and where you want it to go.',
    forLabel: 'Write to me about',
    topics: ['Brand development', 'Creative direction', 'Brand building', 'Personal branding', 'Creative projects', 'Collaborations'],
    linkedinNote: 'Message me on LinkedIn',
    emailNote: 'Write to me directly',
    small: 'Replies within a few working days',
  },

  footer: {
    index: 'Index',
    expertise: 'Expertise',
    elsewhere: 'Elsewhere',
    back: 'Back to the top',
  },
}

export type Content = typeof en
