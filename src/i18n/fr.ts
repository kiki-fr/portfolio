import type { Content } from './en'

/**
 * FRANÇAIS — same shape as en.ts.
 */
export const fr: Content = {
  meta: {
    title: 'Karen Iredy — Brand & Creative Project Lead',
    description:
      'Karen Iredy construit, développe et dirige des marques — pour des entreprises, des produits et des personnes. Construction de marque, direction créative, développement de marque et personal branding, de la première idée à la réalisation.',
  },

  common: {
    role: 'Brand & Creative Project Lead',
    expertise: ['Construction de marque', 'Direction créative', 'Développement de marque', 'Personal branding'],
    location: 'Basée en Europe · Projets à l’international',
    issue: 'Vol. 02',
    present: 'Aujourd’hui',
    current: 'En cours',
  },

  nav: {
    work: 'Projets',
    career: 'Parcours',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu',
    language: 'Langue',
    backToTop: 'retour en haut',
    primary: 'Navigation principale',
  },

  /** Names shown in the margin rail and section folios. */
  sections: {
    index: 'Couverture',
    intro: 'Point de vue',
    work: 'Projets choisis',
    career: 'Parcours',
    contact: 'Contact',
  },

  cursor: { open: 'Ouvrir', talk: 'Parlons-en', jump: 'Aller' },

  hero: {
    srTitle: 'Je construis des marques, de l’idée à la réalité.',
    l1: 'Je construis',
    l2: 'des marques,',
    /** l3 is the glitching giant line; the second part is drawn hollow — the idea before it exists. */
    l3: 'de l’',
    l3hollow: 'idée',
    l4serif: 'à',
    l4: 'la réalité.',
    fig: 'Fig. 01 — Argent liquide, étude',
    tag: ['Marques construites depuis 2015', 'Idée → marché — Nº 001'],
    ctaWork: 'Voir les projets',
    ctaCareer: 'Découvrir le parcours',
    index: 'Sommaire ↓',
  },

  intro: {
    marquee: ['Construction de marque', 'Direction créative', 'Développement de marque', 'Personal branding'],
    titleA: 'Depuis 2015,',
    titleB: 'des marques menées de l’idée au marché.',
    /** Statement split in segments; `note` adds a footnote marker after the segment. */
    statement: [
      { text: 'Je construis, développe et dirige des' },
      { text: 'marques', note: 1 },
      { text: '— pour des entreprises, des' },
      { text: 'produits', note: 2 },
      { text: 'et des' },
      { text: 'personnes', note: 3 },
      { text: '— de la première idée jusqu’au jour où elles partent à la rencontre du monde.' },
    ],
    footnotes: [
      { k: 'Marques', v: 'Concept, positionnement, identité, récit et développement commercial. La marque entière, pas seulement son apparence.' },
      { k: 'Produits', v: 'Sacs à main, joaillerie, carnets et cahiers d’exercices, une pâte à tartiner gourmet — conçus, sourcés, produits et vendus.' },
      { k: 'Personnes', v: 'Le personal branding, c’est la construction de marque appliquée à une personne, pour que son identité, son expertise et son ambition ne fassent qu’un.' },
    ],
  },

  work: {
    titleA: 'Projets',
    titleB: 'choisis',
    note: 'Cinq marques que j’ai fondées, cocréées ou dirigées — chacune menée d’une idée à quelque chose de réel.',
    count: 'marques',
    open: 'Ouvrir le projet',
    drawer: {
      role: 'Rôle',
      period: 'Période',
      built: 'Ce que j’ai construit',
      highlights: 'Faits marquants',
      chapter: 'Lire le chapitre dans Parcours',
      next: 'Projet suivant',
      foot: 'Vous construisez quelque chose sur un territoire proche ?',
      cta: 'Me contacter',
      close: 'Fermer le projet',
    },
  },

  /** Text for each brand, keyed by slug (see src/data/projects.ts). */
  projects: {
    'cleare-maddicen': {
      category: 'Sacs à main · Construction de marque',
      role: 'Fondatrice & designer',
      short: 'Une marque de sacs à main portée par la couleur, menée du concept à un projet commercial à rayonnement international.',
      intro:
        'Une marque de sacs à main portée par la couleur, développée d’un concept jusqu’à un projet commercial à rayonnement international. J’ai construit le concept de marque, le produit, l’identité visuelle et l’entreprise qui l’entoure.',
      built: [
        'Concept & identité de marque',
        'Design & développement produit',
        'Direction créative',
        'Positionnement produit',
        'Développement commercial',
        'Relations détaillants & grossistes',
        'Collaborations',
        'Communication de marque',
      ],
      highlights: [
        'Expansion sur plusieurs marchés des Amériques.',
        'Présentée lors d’un événement entrepreneurial dans la Silicon Valley.',
        'Presse : InStyle, Scarlette Magazine, Univisión, Arriba Corazones, El Mural.',
        'Collaboration en édition limitée avec la maison de maroquinerie Fernando Cuadra.',
        'Une partie des bénéfices a été reversée à des refuges et à des personnes ayant besoin d’un soutien médical.',
      ],
      takeaway: 'Tout le parcours en une seule marque : idée, produit, positionnement, marché.',
    },
    asteria: {
      category: 'Joaillerie · Design produit',
      role: 'Fondatrice & designer',
      short: 'Une joaillerie sur commande en or, argent et pierres — avec une facette conceptuelle et sculpturale.',
      intro:
        'Une marque de bijoux qui explore le design, les matières et l’accessoire contemporain. J’ai développé une joaillerie sur commande en or, argent et pierres, puis je me suis tournée vers des pièces plus conceptuelles et sculpturales.',
      built: [
        'Développement de marque',
        'Design produit',
        'Direction créative',
        'Détection de tendances',
        'Sourcing des matières',
        'Développement produit',
        'Design conceptuel',
        'Positionnement de marque',
      ],
      highlights: [
        'Tendance choker de 2017–2018 repérée tôt : un choker en cuir et cristaux Swarovski qui a gagné en notoriété au cours de ce cycle.',
        'Des pièces sculpturales en cuir italien, obtenu grâce à un partenariat avec Fernando Cuadra.',
      ],
      takeaway: 'Le développement de marque comme recherche de matière : tendance, matière, forme.',
    },
    femedivo: {
      subtitle: 'Fédération mexicaine de disc golf',
      category: 'Marque institutionnelle · Communication',
      role: 'Directrice de la communication',
      short: 'Identité visuelle et stratégie de communication pour la Fédération mexicaine de disc golf.',
      intro:
        'La pensée de marque appliquée à une institution sportive. J’ai développé l’identité visuelle et la stratégie de communication de la fédération, et veillé à la cohérence de sa communication nationale et internationale.',
      built: [
        'Communication visuelle',
        'Branding institutionnel',
        'Stratégie de communication',
        'Réseaux sociaux',
        'Développement de campagnes',
        'Communication nationale & internationale',
        'Cohérence visuelle & direction des contenus',
      ],
      highlights: [],
      takeaway: 'La même rigueur, appliquée à une institution et à un sport.',
    },
    'divyne-and-co': {
      category: 'Écosystème éducatif · Produit',
      role: 'Cocréatrice — Développement de produits éducatifs & de marque',
      short: 'Un écosystème d’éducation et de transformation personnelle, fait de carnets, de cahiers d’exercices, de méthodes et d’expériences d’apprentissage.',
      intro:
        'Un écosystème d’éducation et de transformation personnelle, construit à travers des produits, des contenus et des expériences d’apprentissage. J’ai codéveloppé ses carnets, ses cahiers d’exercices, ses méthodologies et ses ateliers.',
      built: [
        'Développement de concept',
        'Développement de produits éducatifs',
        'Développement de contenus',
        'Développement de marque',
        'Direction créative',
        'Architecture produit',
        'Conception d’expériences d’apprentissage',
        'Ateliers & expériences éducatives',
      ],
      highlights: [],
      takeaway: 'Du savoir transformé en produits, en expériences et en écosystème de marque.',
    },
    'petite-praline': {
      category: 'Épicerie fine · Construction de marque',
      role: 'Cofondatrice & directrice de marque',
      short: 'Une pâte à tartiner artisanale haut de gamme, noisette et caramel, inspirée des cultures culinaires française et grecque.',
      intro:
        'Une pâte à tartiner artisanale haut de gamme, noisette et caramel, inspirée des cultures culinaires française et grecque. J’ai codéveloppé le produit et la marque — du packaging et du positionnement à la production et aux ventes.',
      built: [
        'Concept produit',
        'Développement de marque',
        'Packaging',
        'Positionnement produit',
        'Direction créative',
        'Planification de la production',
        'Contrôle qualité',
        'Ventes & relations avec les détaillants',
        'Communication de marque',
      ],
      highlights: ['Environ 50–100 unités vendues par mois la première année, via des clients directs, des marchés locaux et des revendeurs partenaires.'],
      takeaway: 'Une petite marque où chaque décision se voit : produit, packaging, rayon.',
    },
  },

  career: {
    aside: '2015 — aujourd’hui',
    titleA: 'Un parcours',
    titleB: 'à construire des marques.',
    lede: 'Des idées, des entreprises et des marques qui ont pris vie.',
    intro:
      'Chaque chapitre a commencé par une idée et est devenu une marque : un produit en rayon, une institution avec sa propre voix, un écosystème où l’on apprend. J’applique aujourd’hui la même méthode aux personnes — le personal branding, c’est la construction de marque appliquée à un individu.',
    navLabel: 'Chapitres du parcours',
    hint: 'Faites défiler ou choisissez un chapitre',
    chapter: 'Chapitre',
    built: 'Ce que j’ai construit',
    highlights: 'Faits marquants',
    open: 'Voir le projet',
    community: {
      label: 'Communauté & collaborations',
      short: 'Communauté',
      items: [{ role: 'Ambassadrice de marque' }],
    },
    next: {
      label: 'Prochain chapitre',
      short: 'Suite',
      title: 'Une marque à votre nom.',
      text: 'Je travaille avec des fondateurs, des créatifs, des entrepreneurs et des experts qui veulent construire une marque singulière — pour une entreprise ou pour eux-mêmes. Même méthode : identité, positionnement, récit, direction visuelle et un écosystème cohérent.',
      cta: 'Engager la conversation',
    },
  },

  contact: {
    titleA: 'Et',
    titleASerif: 'vous,',
    titleB: 'que construisez-vous',
    lede: 'Une marque, un produit, un projet créatif — ou la marque que vous êtes. Dites-moi où en est votre projet et où vous voulez l’emmener.',
    forLabel: 'Écrivez-moi au sujet de',
    topics: ['Développement de marque', 'Direction créative', 'Construction de marque', 'Personal branding', 'Projets créatifs', 'Collaborations'],
    linkedinNote: 'Écrivez-moi sur LinkedIn',
    emailNote: 'Écrivez-moi directement',
    small: 'Réponse sous quelques jours ouvrés',
  },

  footer: {
    index: 'Sommaire',
    expertise: 'Expertise',
    elsewhere: 'Ailleurs',
    back: 'Retour en haut',
  },
}
