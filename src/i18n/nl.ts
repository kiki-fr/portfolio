import type { Content } from './en'

/**
 * NEDERLANDS — same shape as en.ts.
 */
export const nl: Content = {
  meta: {
    title: 'Karen Iredy — Brand & Creative Project Lead',
    description:
      'Karen Iredy bouwt, ontwikkelt en leidt merken — voor bedrijven, producten en mensen. Merkopbouw, creatieve regie, merkontwikkeling en personal branding, van eerste idee tot uitvoering.',
  },

  common: {
    role: 'Brand & Creative Project Lead',
    expertise: ['Merkopbouw', 'Creatieve regie', 'Merkontwikkeling', 'Personal branding'],
    location: 'Gevestigd in Europa · Internationaal werkzaam',
    issue: 'Vol. 02',
    present: 'Heden',
    current: 'Huidig',
  },

  nav: {
    work: 'Werk',
    career: 'Loopbaan',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Sluiten',
    skip: 'Naar de inhoud',
    language: 'Taal',
    backToTop: 'terug naar boven',
    primary: 'Hoofdnavigatie',
  },

  /** Names shown in the margin rail and section folios. */
  sections: {
    index: 'Cover',
    intro: 'Standpunt',
    work: 'Geselecteerd werk',
    career: 'Loopbaan',
    contact: 'Contact',
  },

  cursor: { open: 'Open', talk: 'Even praten', jump: 'Ga' },

  hero: {
    srTitle: 'Ik bouw merken, van idee tot realiteit.',
    l1: 'Ik bouw',
    l2: 'merken,',
    /** l3 is the glitching giant line; the second part is drawn hollow — the idea before it exists. */
    l3: 'van',
    l3hollow: 'idee',
    l4serif: 'tot',
    l4: 'realiteit.',
    fig: 'Fig. 01 — Vloeibaar zilver, studie',
    tag: ['Merken bouwen sinds 2015', 'Idee → markt — Nº 001'],
    ctaWork: 'Bekijk het werk',
    ctaCareer: 'Ontdek de loopbaan',
    index: 'Index ↓',
  },

  intro: {
    marquee: ['Merkopbouw', 'Creatieve regie', 'Merkontwikkeling', 'Personal branding'],
    titleA: 'Sinds 2015',
    titleB: 'merken van idee naar markt gebracht.',
    /** Statement split in segments; `note` adds a footnote marker after the segment. */
    statement: [
      { text: 'Ik bouw, ontwikkel en leid' },
      { text: 'merken', note: 1 },
      { text: '— voor bedrijven,' },
      { text: 'producten', note: 2 },
      { text: 'en' },
      { text: 'mensen', note: 3 },
      { text: '— van het eerste idee tot de dag dat ze de wereld in gaan.' },
    ],
    footnotes: [
      { k: 'Merken', v: 'Concept, positionering, identiteit, verhaal en commerciële ontwikkeling. Het hele merk, niet alleen hoe het eruitziet.' },
      { k: 'Producten', v: 'Handtassen, fijne sieraden, journals en werkboeken, een gourmet-smeerpasta — ontworpen, ingekocht, geproduceerd en verkocht.' },
      { k: 'Mensen', v: 'Personal branding: merkopbouw toegepast op één persoon, zodat identiteit, expertise en ambitie als één geheel overkomen.' },
    ],
  },

  work: {
    titleA: 'Geselecteerd',
    titleB: 'werk',
    note: 'Vijf merken die ik heb opgericht, mee ontwikkeld of geleid — stuk voor stuk van idee tot iets echts gebracht.',
    count: 'merken',
    open: 'Open het project',
    drawer: {
      role: 'Rol',
      period: 'Periode',
      built: 'Wat ik heb gebouwd',
      highlights: 'Hoogtepunten',
      chapter: 'Lees het hoofdstuk in Loopbaan',
      next: 'Volgend project',
      foot: 'Bouw je iets in een vergelijkbaar territorium?',
      cta: 'Neem contact op',
      close: 'Project sluiten',
    },
  },

  /** Text for each brand, keyed by slug (see src/data/projects.ts). */
  projects: {
    'cleare-maddicen': {
      category: 'Handtassen · Merkopbouw',
      role: 'Oprichter & designer',
      short: 'Een kleurgedreven handtassenmerk, van concept tot commercieel project met internationaal bereik.',
      intro:
        'Een kleurgedreven handtassenmerk, ontwikkeld van concept tot commercieel project met internationaal bereik. Ik bouwde het merkconcept, het product, de visuele identiteit en het bedrijf eromheen.',
      built: [
        'Merkconcept & identiteit',
        'Productontwerp & -ontwikkeling',
        'Creatieve regie',
        'Productpositionering',
        'Commerciële ontwikkeling',
        'Retail- & wholesalerelaties',
        'Samenwerkingen',
        'Merkcommunicatie',
      ],
      highlights: [
        'Uitgebreid naar meerdere markten op het Amerikaanse continent.',
        'Gepresenteerd op een ondernemersevenement in Silicon Valley.',
        'Pers: InStyle, Scarlette Magazine, Univisión, Arriba Corazones, El Mural.',
        'Limited edition in samenwerking met lederwarenhuis Fernando Cuadra.',
        'Een deel van de winst ging naar opvangcentra en naar mensen die medische hulp nodig hadden.',
      ],
      takeaway: 'Het hele traject in één merk: idee, product, positionering, markt.',
    },
    asteria: {
      category: 'Fijne sieraden · Productontwerp',
      role: 'Oprichter & designer',
      short: 'Fijne sieraden op bestelling in goud, zilver en edelstenen — met een conceptuele, sculpturale kant.',
      intro:
        'Een sieradenmerk dat ontwerp, materialen en het hedendaagse accessoire onderzoekt. Ik ontwikkelde fijne sieraden op bestelling in goud, zilver en edelstenen, en bewoog daarna naar meer conceptuele, sculpturale stukken.',
      built: [
        'Merkontwikkeling',
        'Productontwerp',
        'Creatieve regie',
        'Trendsignalering',
        'Materiaalinkoop',
        'Productontwikkeling',
        'Conceptueel ontwerp',
        'Merkpositionering',
      ],
      highlights: [
        'De chokertrend van 2017–2018 vroeg herkend: een choker van leer en Swarovski-kristal die in die periode erkenning kreeg.',
        'Sculpturale stukken in Italiaans leer, ingekocht via een partnerschap met Fernando Cuadra.',
      ],
      takeaway: 'Merkontwikkeling als materiaalonderzoek: trend, materiaal, vorm.',
    },
    femedivo: {
      subtitle: 'Mexicaanse Discgolffederatie',
      category: 'Institutioneel merk · Communicatie',
      role: 'Directeur communicatie',
      short: 'Visuele identiteit en communicatiestrategie voor de Mexicaanse Discgolffederatie.',
      intro:
        'Merkdenken toegepast op een sportinstelling. Ik ontwikkelde de visuele identiteit en communicatiestrategie van de federatie en hield de nationale en internationale communicatie consistent.',
      built: [
        'Visuele communicatie',
        'Institutionele branding',
        'Communicatiestrategie',
        'Social media',
        'Campagneontwikkeling',
        'Nationale & internationale communicatie',
        'Visuele consistentie & contentregie',
      ],
      highlights: [],
      takeaway: 'Dezelfde nauwgezetheid, toegepast op een instelling en een sport.',
    },
    'divyne-and-co': {
      category: 'Educatief ecosysteem · Product',
      role: 'Co-creator — educatieve product- & merkontwikkeling',
      short: 'Een ecosysteem voor educatie en persoonlijke transformatie, met journals, werkboeken, methodes en leerervaringen.',
      intro:
        'Een ecosysteem voor educatie en persoonlijke transformatie, opgebouwd uit producten, content en leerervaringen. Ik heb de journals, werkboeken, methodieken en workshops mee ontwikkeld.',
      built: [
        'Conceptontwikkeling',
        'Ontwikkeling van educatieve producten',
        'Contentontwikkeling',
        'Merkontwikkeling',
        'Creatieve regie',
        'Productarchitectuur',
        'Ontwikkeling van leerervaringen',
        'Workshops & educatieve ervaringen',
      ],
      highlights: [],
      takeaway: 'Kennis omgezet in producten, ervaringen en een merkecosysteem.',
    },
    'petite-praline': {
      category: 'Gourmetproduct · Merkopbouw',
      role: 'Medeoprichter & brand director',
      short: 'Een ambachtelijke premium smeerpasta van hazelnoot en karamel, geïnspireerd door de Franse en Griekse eetcultuur.',
      intro:
        'Een ambachtelijke premium smeerpasta van hazelnoot en karamel, geïnspireerd door de Franse en Griekse eetcultuur. Ik heb het product en het merk mee ontwikkeld — van verpakking en positionering tot productie en verkoop.',
      built: [
        'Productconcept',
        'Merkontwikkeling',
        'Verpakking',
        'Productpositionering',
        'Creatieve regie',
        'Productieplanning',
        'Kwaliteitscontrole',
        'Verkoop & retailrelaties',
        'Merkcommunicatie',
      ],
      highlights: ['Ongeveer 50–100 stuks per maand verkocht in het eerste jaar, via directe klanten, lokale markten en retailpartners.'],
      takeaway: 'Een klein merk waarin elke beslissing zichtbaar is: product, verpakking, schap.',
    },
  },

  career: {
    aside: '2015 — heden',
    titleA: 'Een loopbaan in',
    titleB: 'het bouwen van merken.',
    lede: 'Ideeën, bedrijven en merken tot leven gebracht.',
    intro:
      'Elk hoofdstuk begon als idee en werd een merk: een product in het schap, een instelling met een stem, een ecosysteem waar mensen van leren. Nu pas ik dezelfde methode toe op mensen — personal branding is merkopbouw, toegepast op één persoon.',
    navLabel: 'Hoofdstukken van de loopbaan',
    hint: 'Scroll, of kies een hoofdstuk',
    chapter: 'Hoofdstuk',
    built: 'Wat ik heb gebouwd',
    highlights: 'Hoogtepunten',
    open: 'Bekijk het project',
    community: {
      label: 'Community & samenwerkingen',
      short: 'Community',
      items: [{ role: 'Merkambassadeur' }],
    },
    next: {
      label: 'Volgend hoofdstuk',
      short: 'Volgende',
      title: 'Een merk met jouw naam erop.',
      text: 'Ik werk met oprichters, creatieven, ondernemers en experts die een onderscheidend merk willen bouwen — voor een bedrijf of voor zichzelf. Dezelfde methode: identiteit, positionering, verhaal, visuele richting en een ecosysteem dat één geheel vormt.',
      cta: 'Begin een gesprek',
    },
  },

  contact: {
    titleA: 'Wat ben',
    titleASerif: 'jij',
    titleB: 'aan het bouwen',
    lede: 'Een merk, een product, een creatief project — of het merk dat jij bent. Vertel me waar het nu staat en waar je het naartoe wilt brengen.',
    forLabel: 'Schrijf me over',
    topics: ['Merkontwikkeling', 'Creatieve regie', 'Merkopbouw', 'Personal branding', 'Creatieve projecten', 'Samenwerkingen'],
    linkedinNote: 'Stuur me een bericht op LinkedIn',
    emailNote: 'Schrijf me rechtstreeks',
    small: 'Antwoord binnen een paar werkdagen',
  },

  footer: {
    index: 'Index',
    expertise: 'Expertise',
    elsewhere: 'Elders',
    back: 'Terug naar boven',
  },
}
