# Karen Iredy — Brand & Creative Project Lead

**Brand Building · Creative Direction · Brand Development · Personal Branding**

Karen Iredy's portfolio: an editorial, glitch-accented site with three destinations,
**Work**, **Career** and **Contact**. It is live at https://kiki-fr.github.io/portfolio/.

Built with **React + TypeScript + Vite**, **Framer Motion** for motion and **Lucide** icons.
Styling is plain CSS with design tokens. The editorial, asymmetric layouts are easier to
art-direct in hand-written CSS.

---

## 1. Run the project

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # once
npm run dev      # local dev server → http://localhost:5173
npm run build    # type-check + production build into /dist
npm run preview  # preview the production build
```

---

## 2. Project structure

```
index.html              SEO, Open Graph, fonts, structured data
public/                 static files served as-is (favicon, images)
src/
  main.tsx              entry point
  App.tsx               page order
  styles/
    tokens.css          ← colours, fonts, type scale, spacing, motion (design tokens)
    global.css          base styles, buttons, glitch, reduced-motion rules
  data/
    site.ts             name, email, LinkedIn, navigation
    sections.ts         page order and folio numbers
    projects.ts         ← THE BRANDS: periods, chapter numbers, images, layout
    art.ts              image system + hero/contact images
  i18n/                 ← ALL TEXT, one file per language (en, es, nl, de, fr)
  components/           reusable pieces (ArtSlot, Fragments, Header, Footer, Rails, Cursor…)
  sections/             Hero, Intro, Work (+ ProjectDrawer), Career, Contact
  hooks/                media queries, active section, sheet transition
```

Page order: language portal → Hero → Point of view → **01 Work** → **02 Career** → **03 Contact** → Footer.

- **Work** is the visual portfolio: five brands in an editorial composition. Each opens a
  dedicated project view at `#work/<slug>` (shareable; the browser's back button closes it).
- **Career** is the interactive timeline: a sticky navigator (big chapter number, progress
  line, clickable chapters) on desktop, a sticky chapter bar on phones. Each chapter has an
  anchor, e.g. `#chapter-asteria`. Names are drawn as outlines until their chapter is reached.
- **Contact** is direct: LinkedIn, plus email once it is set (see §5).

---

## 3. Add real images (most important next step)

Every brand currently shows an **abstract, art-directed cover** (no `src`), not project
photography. To use real images:

1. Put the files in `public/images/work/<slug>/`, e.g. `public/images/work/asteria/cover.jpg`.
2. In `src/data/projects.ts`, add `src` to the brand's `cover`, and optional `gallery` images:

```ts
cover: { variant: 'shard', alt: 'Asteria — leather and Swarovski crystal choker', src: 'images/work/asteria/cover.jpg' },
gallery: [
  { variant: 'mono', alt: 'Asteria — sculptural piece in Italian leather', src: 'images/work/asteria/02.jpg' },
],
```

- The same cover is used in Work, in the project view and (cut into strips) in the Career chapter.
- The gallery appears in the project view only when it has images.
- Always write a meaningful `alt`. Export JPG/WebP at about 2000px on the long side, under 400 KB if possible.

---

## 4. Edit text (5 languages)

The site opens with a **language portal** (English, Español, Nederlands, Deutsch, Français).
The choice is remembered, and the header's language button reopens the portal.
To link straight to one language, add `?lang=es` (or `en`, `nl`, `de`, `fr`) to the URL.

**All visible text lives in `src/i18n/`**, one file per language with exactly the same structure.
TypeScript reports an error if a language is missing a key.

- Brand texts (role, description, what I built, highlights): `projects` in each language file.
- Career page texts: `career`. Community & collaborations: `career.community` + `community` in `src/data/projects.ts`.

**Facts rule:** highlights, press and numbers come from documented experience only.
Never add a metric, client or result that isn't verified.

---

## 5. Contact

There is no form: contact goes directly to LinkedIn and email.

- **Email:** set `site.email` in `src/data/site.ts`. While it is empty, no email is shown anywhere.
- **LinkedIn / Instagram:** `site.socials` in the same file (an empty `href` hides a link).

---

## 6. Deploy (GitHub Pages)

Every push to `main` builds and publishes the site via `.github/workflows/deploy.yml`.
The build uses relative asset paths (`base: './'`), so it works on GitHub Pages, Netlify,
Vercel or a custom domain unchanged. With a custom domain, update the URLs in `index.html`.

Still to add:

- [ ] Real project images (§3).
- [ ] Public email (§5).
- [ ] `public/og-image.png` (1200×630) for link previews, then add
      `<meta property="og:image" content="https://kiki-fr.github.io/portfolio/og-image.png" />` to `index.html`.

---

## Accessibility and motion

- Semantic landmarks, one `h1`, ordered headings, skip link, visible focus states.
- All motion respects `prefers-reduced-motion`: the custom cursor, parallax and glitch switch off.
- Glitch is an accent: the hero headline glitches briefly every few seconds; elsewhere it is a single short burst on hover or when a Career chapter becomes active.
- The custom cursor only appears on devices with a fine pointer (never on touch).
- Mobile has its own layouts: full-screen menu, single-column Work, a sticky chapter bar in Career, no hover-only interactions.
