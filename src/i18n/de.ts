import type { Content } from './en'

/**
 * DEUTSCH — same shape as en.ts.
 */
export const de: Content = {
  meta: {
    title: 'Karen Iredy — Brand & Creative Project Lead',
    description:
      'Karen Iredy baut, entwickelt und führt Marken — für Unternehmen, Produkte und Menschen. Markenaufbau, Creative Direction, Markenentwicklung und Personal Branding, von der ersten Idee bis zur Umsetzung.',
  },

  common: {
    role: 'Brand & Creative Project Lead',
    expertise: ['Markenaufbau', 'Creative Direction', 'Markenentwicklung', 'Personal Branding'],
    location: 'Mit Sitz in Europa · International tätig',
    issue: 'Vol. 02',
    present: 'Heute',
    current: 'Aktuell',
  },

  nav: {
    work: 'Arbeiten',
    career: 'Werdegang',
    contact: 'Kontakt',
    menu: 'Menü',
    close: 'Schließen',
    skip: 'Zum Inhalt springen',
    language: 'Sprache',
    backToTop: 'nach oben',
    primary: 'Hauptnavigation',
  },

  /** Names shown in the margin rail and section folios. */
  sections: {
    index: 'Cover',
    intro: 'Haltung',
    work: 'Ausgewählte Arbeiten',
    career: 'Werdegang',
    contact: 'Kontakt',
  },

  cursor: { open: 'Öffnen', talk: 'Reden wir', jump: 'Los' },

  hero: {
    srTitle: 'Ich baue Marken, von der Idee zur Realität.',
    l1: 'Ich baue',
    l2: 'Marken,',
    /** l3 is the glitching giant line; the second part is drawn hollow — the idea before it exists. */
    l3: 'von der',
    l3hollow: 'Idee',
    l4serif: 'zur',
    l4: 'Realität.',
    fig: 'Fig. 01 — Flüssiges Silber, Studie',
    tag: ['Markenaufbau seit 2015', 'Idee → Markt — Nº 001'],
    ctaWork: 'Die Arbeiten ansehen',
    ctaCareer: 'Den Werdegang entdecken',
    index: 'Index ↓',
  },

  intro: {
    marquee: ['Markenaufbau', 'Creative Direction', 'Markenentwicklung', 'Personal Branding'],
    titleA: 'Seit 2015',
    titleB: 'Marken von der Idee auf den Markt gebracht.',
    /** Statement split in segments; `note` adds a footnote marker after the segment. */
    statement: [
      { text: 'Ich baue, entwickle und führe' },
      { text: 'Marken', note: 1 },
      { text: '— für Unternehmen,' },
      { text: 'Produkte', note: 2 },
      { text: 'und' },
      { text: 'Menschen', note: 3 },
      { text: '— von der ersten Idee bis zu dem Tag, an dem sie in die Welt hinausgehen.' },
    ],
    footnotes: [
      { k: 'Marken', v: 'Konzept, Positionierung, Identität, Narrativ und kommerzielle Entwicklung. Die ganze Marke, nicht nur ihr Aussehen.' },
      { k: 'Produkte', v: 'Handtaschen, Feinschmuck, Journals und Arbeitsbücher, ein Gourmet-Aufstrich — entworfen, beschafft, produziert und verkauft.' },
      { k: 'Menschen', v: 'Personal Branding: Markenaufbau für eine einzelne Person, damit Identität, Expertise und Ambition als Einheit wirken.' },
    ],
  },

  work: {
    titleA: 'Ausgewählte',
    titleB: 'Arbeiten',
    note: 'Fünf Marken, die ich gegründet, mitgestaltet oder geleitet habe — jede aus einer Idee zu etwas Echtem gemacht.',
    count: 'Marken',
    open: 'Projekt öffnen',
    drawer: {
      role: 'Rolle',
      period: 'Zeitraum',
      built: 'Was ich aufgebaut habe',
      highlights: 'Highlights',
      chapter: 'Das Kapitel im Werdegang lesen',
      next: 'Nächstes Projekt',
      foot: 'Baust du etwas in einem ähnlichen Terrain?',
      cta: 'Kontakt aufnehmen',
      close: 'Projekt schließen',
    },
  },

  /** Text for each brand, keyed by slug (see src/data/projects.ts). */
  projects: {
    'cleare-maddicen': {
      category: 'Handtaschen · Markenaufbau',
      role: 'Gründerin & Designerin',
      short: 'Eine Handtaschenmarke, die von Farbe lebt — vom Konzept bis zum kommerziellen Projekt mit internationaler Reichweite.',
      intro:
        'Eine Handtaschenmarke, die von Farbe lebt — vom Konzept zu einem kommerziellen Projekt mit internationaler Reichweite entwickelt. Ich habe das Markenkonzept, das Produkt, die visuelle Identität und das Geschäft dahinter aufgebaut.',
      built: [
        'Markenkonzept & Identität',
        'Produktdesign & -entwicklung',
        'Creative Direction',
        'Produktpositionierung',
        'Kommerzielle Entwicklung',
        'Beziehungen zu Einzel- & Großhandel',
        'Kooperationen',
        'Markenkommunikation',
      ],
      highlights: [
        'Expansion in mehrere Märkte auf dem amerikanischen Kontinent.',
        'Vorgestellt auf einer Entrepreneurship-Veranstaltung im Silicon Valley.',
        'Presse: InStyle, Scarlette Magazine, Univisión, Arriba Corazones, El Mural.',
        'Limited-Edition-Kollaboration mit dem Lederwarenhaus Fernando Cuadra.',
        'Ein Teil der Gewinne ging an Notunterkünfte und an Menschen, die medizinische Hilfe brauchten.',
      ],
      takeaway: 'Der ganze Weg in einer Marke: Idee, Produkt, Positionierung, Markt.',
    },
    asteria: {
      category: 'Feinschmuck · Produktdesign',
      role: 'Gründerin & Designerin',
      short: 'Feinschmuck auf Bestellung in Gold, Silber und Edelsteinen — mit einer konzeptuellen, skulpturalen Seite.',
      intro:
        'Eine Schmuckmarke, die Design, Materialien und das zeitgenössische Accessoire erforscht. Ich habe Feinschmuck auf Bestellung in Gold, Silber und Edelsteinen entwickelt und mich dann konzeptuelleren, skulpturaleren Stücken zugewandt.',
      built: [
        'Markenentwicklung',
        'Produktdesign',
        'Creative Direction',
        'Trenderkennung',
        'Materialbeschaffung',
        'Produktentwicklung',
        'Konzeptdesign',
        'Markenpositionierung',
      ],
      highlights: [
        'Den Choker-Trend 2017–2018 früh erkannt: ein Choker aus Leder und Swarovski-Kristallen, der in dieser Phase Anerkennung fand.',
        'Skulpturale Stücke aus italienischem Leder, bezogen über eine Partnerschaft mit Fernando Cuadra.',
      ],
      takeaway: 'Markenentwicklung als Materialforschung: Trend, Material, Form.',
    },
    femedivo: {
      subtitle: 'Mexikanischer Discgolf-Verband',
      category: 'Institutionelle Marke · Kommunikation',
      role: 'Kommunikationsdirektorin',
      short: 'Visuelle Identität und Kommunikationsstrategie für den Mexikanischen Discgolf-Verband.',
      intro:
        'Markendenken, angewandt auf eine Sportinstitution. Ich habe die visuelle Identität und die Kommunikationsstrategie des Verbands entwickelt und seine nationale und internationale Kommunikation konsistent gehalten.',
      built: [
        'Visuelle Kommunikation',
        'Institutionelles Branding',
        'Kommunikationsstrategie',
        'Social Media',
        'Kampagnenentwicklung',
        'Nationale & internationale Kommunikation',
        'Visuelle Konsistenz & inhaltliche Leitung',
      ],
      highlights: [],
      takeaway: 'Dieselbe Gründlichkeit, angewandt auf eine Institution und eine Sportart.',
    },
    'divyne-and-co': {
      category: 'Bildungs-Ökosystem · Produkt',
      role: 'Mitgestalterin — Bildungsprodukt- & Markenentwicklung',
      short: 'Ein Ökosystem für Bildung und persönliche Transformation — aus Journals, Arbeitsbüchern, Methoden und Lernerfahrungen.',
      intro:
        'Ein Ökosystem für Bildung und persönliche Transformation, aufgebaut aus Produkten, Inhalten und Lernerfahrungen. Ich habe die Journals, Arbeitsbücher, Methodiken und Workshops mitentwickelt.',
      built: [
        'Konzeptentwicklung',
        'Entwicklung von Bildungsprodukten',
        'Content-Entwicklung',
        'Markenentwicklung',
        'Creative Direction',
        'Produktarchitektur',
        'Entwicklung von Lernerfahrungen',
        'Workshops & Bildungserlebnisse',
      ],
      highlights: [],
      takeaway: 'Wissen, verwandelt in Produkte, Erlebnisse und ein Marken-Ökosystem.',
    },
    'petite-praline': {
      category: 'Feinkost · Markenaufbau',
      role: 'Mitgründerin & Brand Director',
      short: 'Ein handgemachter Premium-Aufstrich aus Haselnuss und Karamell, inspiriert von französischer und griechischer Esskultur.',
      intro:
        'Ein handgemachter Premium-Aufstrich aus Haselnuss und Karamell, inspiriert von französischer und griechischer Esskultur. Ich habe Produkt und Marke mitentwickelt — von Verpackung und Positionierung bis zu Produktion und Verkauf.',
      built: [
        'Produktkonzept',
        'Markenentwicklung',
        'Verpackung',
        'Produktpositionierung',
        'Creative Direction',
        'Produktionsplanung',
        'Qualitätskontrolle',
        'Vertrieb & Handelsbeziehungen',
        'Markenkommunikation',
      ],
      highlights: ['Rund 50–100 Stück pro Monat im ersten Jahr verkauft, über Direktkunden, lokale Märkte und Handelspartner.'],
      takeaway: 'Eine kleine Marke, in der jede Entscheidung sichtbar ist: Produkt, Verpackung, Regal.',
    },
  },

  career: {
    aside: '2015 — heute',
    titleA: 'Eine Laufbahn im',
    titleB: 'Aufbau von Marken.',
    lede: 'Ideen, Unternehmen und Marken, zum Leben erweckt.',
    intro:
      'Jedes Kapitel begann als Idee und wurde zur Marke: ein Produkt im Regal, eine Institution mit eigener Stimme, ein Ökosystem, von dem Menschen lernen. Heute wende ich dieselbe Methode auf Menschen an — Personal Branding ist Markenaufbau, angewandt auf eine einzelne Person.',
    navLabel: 'Kapitel des Werdegangs',
    hint: 'Scrollen oder ein Kapitel wählen',
    chapter: 'Kapitel',
    built: 'Was ich aufgebaut habe',
    highlights: 'Highlights',
    open: 'Projekt ansehen',
    community: {
      label: 'Community & Kooperationen',
      short: 'Community',
      items: [{ role: 'Markenbotschafterin' }],
    },
    next: {
      label: 'Nächstes Kapitel',
      short: 'Nächstes',
      title: 'Eine Marke, die deinen Namen trägt.',
      text: 'Ich arbeite mit Gründer:innen, Kreativen, Unternehmer:innen und Expert:innen, die eine unverwechselbare Marke aufbauen wollen — für ein Unternehmen oder für sich selbst. Dieselbe Methode: Identität, Positionierung, Narrativ, visuelle Richtung und ein Ökosystem, das zusammenhält.',
      cta: 'Gespräch beginnen',
    },
  },

  contact: {
    titleA: 'Was baust',
    titleASerif: 'du',
    titleB: 'gerade auf',
    lede: 'Eine Marke, ein Produkt, ein kreatives Projekt — oder die Marke, die du bist. Erzähl mir, wo es gerade steht und wohin du es bringen willst.',
    forLabel: 'Schreib mir zu',
    topics: ['Markenentwicklung', 'Creative Direction', 'Markenaufbau', 'Personal Branding', 'Kreative Projekte', 'Kooperationen'],
    linkedinNote: 'Schreib mir auf LinkedIn',
    emailNote: 'Schreib mir direkt',
    small: 'Antwort innerhalb weniger Werktage',
  },

  footer: {
    index: 'Index',
    expertise: 'Expertise',
    elsewhere: 'Anderswo',
    back: 'Zurück nach oben',
  },
}
