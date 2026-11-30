import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import { Folio } from '../components/Folio'
import { Fragments } from '../components/Fragments'
import type { Treatment } from '../components/ArtSlot'
import { MaskLines } from '../components/Reveal'
import { brands, community, formatPeriod, shortYears, type Brand } from '../data/projects'
import { useLang } from '../i18n'
import './Career.css'

const ease = [0.16, 1, 0.3, 1] as const

/** Index positions after the five chapters. */
const COMMUNITY = brands.length
const NEXT = brands.length + 1
const nextNum = String(brands.length + 1).padStart(2, '0')

/** Each image is cut differently, so no two chapters look the same. */
const looks: { treatment: Treatment; offsets: number[] }[] = [
  { treatment: 'foil', offsets: [0, 6, -4, 8, -2] },
  { treatment: 'scan', offsets: [-3, 4, -6, 2, 5] },
  { treatment: 'halftone', offsets: [0, -5, 3, -2, 6, -4, 2, -6, 4] },
  { treatment: 'none', offsets: [4, -3, 0, 6, -5] },
  { treatment: 'foil', offsets: [-2, 5, -5, 3, 0] },
]

/** Reports `index` as the active step while the element crosses the middle of the viewport. */
function useStep(ref: RefObject<HTMLElement>, index: number, onActive: (i: number) => void) {
  const inView = useInView(ref, { margin: '-42% 0px -52% 0px' })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])
}

function Chapter({ brand, index, active, onActive }: { brand: Brand; index: number; active: boolean; onActive: (i: number) => void }) {
  const { t, lang } = useLang()
  const p = t.projects[brand.slug]
  const ref = useRef<HTMLLIElement>(null)
  const [open, setOpen] = useState(false)
  const listId = useId()
  const look = looks[index % looks.length]
  useStep(ref, index, onActive)

  return (
    <li
      ref={ref}
      id={`chapter-${brand.slug}`}
      className={`chapter chapter--${brand.layout} ${active ? 'is-active' : ''}`}
      aria-labelledby={`chapter-${brand.slug}-name`}
    >
      <header className="chapter__head">
        <p className="chapter__meta mono">
          <span className="chapter__num">
            {t.career.chapter} {brand.chapter}
          </span>
          <span className="chapter__rule" aria-hidden="true" />
          <span>{formatPeriod(brand, lang, t.common.present)}</span>
          {brand.end === null && <span className="chapter__now">{t.common.current}</span>}
        </p>
        <h3
          id={`chapter-${brand.slug}-name`}
          className={`chapter__name glitch glitch--hover ${active ? 'glitch--burst' : ''}`}
          data-text={brand.name}
        >
          {brand.name}
        </h3>
        {p.subtitle && <p className="chapter__sub mono">{p.subtitle}</p>}
        <p className="chapter__role serif">{p.role}</p>
      </header>

      <div className="chapter__grid">
        <figure className="chapter__media marks">
          <Fragments
            art={brand.cover}
            slices={look.offsets.length}
            offsets={look.offsets}
            drift={8}
            treatment={look.treatment}
          />
          <figcaption className="chapter__fig fig">
            Fig. {brand.chapter} — {p.category}
          </figcaption>
        </figure>

        <div className="chapter__text">
          <p className="chapter__intro">{p.intro}</p>
          <p className="chapter__take serif">{p.takeaway}</p>

          {p.highlights.length > 0 && (
            <div className="chapter__block">
              <p className="chapter__k mono">{t.career.highlights}</p>
              <ul className="chapter__highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="chapter__block">
            <button className="chapter__toggle" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>
              <span className="mono">{t.career.built}</span>
              <span className="chapter__count mono">{String(p.built.length).padStart(2, '0')}</span>
              <span className="chapter__toggle-icon" aria-hidden="true">
                {open ? <Minus /> : <Plus />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.ul
                  id={listId}
                  className="chapter__built"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  {p.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <a className="chapter__open" href={`#work/${brand.slug}`} data-cursor={t.cursor.open}>
            {t.career.open} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </li>
  )
}

function Community({ onActive }: { onActive: (i: number) => void }) {
  const { t, lang } = useLang()
  const ref = useRef<HTMLElement>(null)
  useStep(ref, COMMUNITY, onActive)
  return (
    <section ref={ref} id="career-community" className="career__community" aria-labelledby="career-community-title">
      <h3 id="career-community-title" className="mono">
        <span aria-hidden="true">+ </span>
        {t.career.community.label}
      </h3>
      <ul>
        {community.map((c, i) => (
          <li key={c.slug}>
            <span className="career__community-name">{c.name}</span>
            <span className="serif">{t.career.community.items[i]?.role}</span>
            <span className="mono">{formatPeriod(c, lang, t.common.present)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function NextChapter({ onActive }: { onActive: (i: number) => void }) {
  const { t } = useLang()
  const n = t.career.next
  const ref = useRef<HTMLElement>(null)
  useStep(ref, NEXT, onActive)
  return (
    <section ref={ref} id="career-next" className="career__next" aria-labelledby="career-next-title">
      <p className="chapter__meta mono">
        <span className="chapter__num">
          {t.career.chapter} {nextNum}
        </span>
        <span className="chapter__rule" aria-hidden="true" />
        <span>{n.label}</span>
      </p>
      <h3 id="career-next-title" className="career__next-title serif">
        {n.title}
      </h3>
      <p className="career__next-text">{n.text}</p>
      <a href="#contact" className="btn btn--light" data-cursor={t.cursor.talk}>
        {n.cta} <ArrowUpRight aria-hidden="true" />
      </a>
    </section>
  )
}

export function Career() {
  const { t } = useLang()
  const c = t.career
  const [active, setActive] = useState(0)
  const bodyRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: bodyRef, offset: ['start 50%', 'end 50%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  /** Navigator entries: the five chapters, then the two minor stops. */
  const steps = [
    ...brands.map((b) => ({ id: `chapter-${b.slug}`, num: b.chapter, name: b.name, years: shortYears(b), minor: false })),
    { id: 'career-community', num: '+', name: c.community.short, years: '', minor: true },
    { id: 'career-next', num: nextNum, name: c.next.short, years: '', minor: true },
  ]
  const now = steps[active]

  return (
    <section id="career" className="career" aria-labelledby="career-title">
      <div className="wrap">
        <Folio id="career" aside={c.aside} />

        <header className="career__head">
          <h2 id="career-title" className="career__title">
            <MaskLines lines={[c.titleA, <span className="serif">{c.titleB}</span>]} />
          </h2>
          <div className="career__intro">
            <p className="career__lede serif">{c.lede}</p>
            <p>{c.intro}</p>
          </div>
        </header>
      </div>

      <div ref={bodyRef} className="wrap career__body">
        {/* The navigator: sticky on desktop, a chapter bar on phones */}
        <nav className="career__nav" aria-label={c.navLabel}>
          <div className="career__counter" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={now.num}
                className="career__big"
                initial={{ y: '60%', opacity: 0, filter: 'blur(12px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: '-60%', opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.7, ease }}
              >
                {now.num}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="career__current" aria-hidden="true">
            <span className="career__current-name">{now.name}</span>
            {now.years && <span className="mono">{now.years}</span>}
          </p>

          <div className="career__index">
            <span className="career__track" aria-hidden="true">
              <motion.span className="career__fill foil" style={{ scaleY: fill }} />
            </span>
            <ol>
              {steps.map((s, i) => (
                <li key={s.id} className={s.minor ? 'is-minor' : undefined}>
                  <a
                    href={`#${s.id}`}
                    className={`career__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
                    aria-current={i === active ? 'step' : undefined}
                    data-cursor={t.cursor.jump}
                  >
                    <span className="career__dot" aria-hidden="true" />
                    <span className="career__step-num mono">{s.num}</span>
                    <span className="career__step-name">{s.name}</span>
                    {s.years && <span className="career__step-years mono">{s.years}</span>}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <motion.span className="career__fillx foil" style={{ scaleX: fill }} aria-hidden="true" />
          <p className="career__hint mono">{c.hint}</p>
        </nav>

        <div className="career__flow">
          <ol className="career__chapters">
            {brands.map((b, i) => (
              <Chapter key={b.slug} brand={b} index={i} active={active === i} onActive={setActive} />
            ))}
          </ol>
          <Community onActive={setActive} />
          <NextChapter onActive={setActive} />
        </div>
      </div>
    </section>
  )
}
