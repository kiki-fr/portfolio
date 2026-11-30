import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { ArtSlot } from '../components/ArtSlot'
import { Fragments } from '../components/Fragments'
import { brandBySlug, formatPeriod, workOrder, type Brand } from '../data/projects'
import { useLang } from '../i18n'
import './ProjectDrawer.css'

/**
 * The dedicated project view (opened by #work/<slug>).
 * Escape, the close button or the browser's back button dismiss it.
 */
export function ProjectDrawer({ brand, onClose }: { brand: Brand; onClose: () => void }) {
  const { t, lang } = useLang()
  const dr = t.work.drawer
  const p = t.projects[brand.slug]
  const closeRef = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const period = formatPeriod(brand, lang, t.common.present)
  const nextSlug = workOrder[(workOrder.indexOf(brand.slug as (typeof workOrder)[number]) + 1) % workOrder.length]
  const next = brandBySlug(nextSlug)!

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus({ preventScroll: true })
    }
  }, [onClose])

  // "Next project" swaps the content in place: start the new one from the top.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [brand.slug])

  /** Close the view, then glide to the chapter in CAREER. */
  const toChapter = () => {
    onClose()
    window.setTimeout(() => document.getElementById(`chapter-${brand.slug}`)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <motion.div
      className="drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(100% 0 0 0)' }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
    >
      <div className="drawer__bar">
        <span className="mono">
          {t.career.chapter} {brand.chapter} — {p.category}
        </span>
        <button ref={closeRef} className="drawer__close" onClick={onClose} aria-label={dr.close}>
          <X aria-hidden="true" />
        </button>
      </div>

      <div className="drawer__scroll" ref={scrollRef}>
        <motion.div
          key={brand.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
        <header className="drawer__head wrap">
          <dl className="drawer__facts mono">
            <div>
              <dt>{dr.role}</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>{dr.period}</dt>
              <dd>{period}</dd>
            </div>
          </dl>
          <h2 id="drawer-title" className="drawer__title">
            {brand.name}
          </h2>
          {p.subtitle && <p className="drawer__subtitle mono">{p.subtitle}</p>}
          <p className="drawer__desc serif">{p.takeaway}</p>
        </header>

        <div className="drawer__hero">
          <Fragments art={brand.cover} slices={6} offsets={[0, 4, -3, 6, -5, 2]} drift={10} priority />
        </div>

        <div className="wrap drawer__body">
          <p className="drawer__intro">{p.intro}</p>

          {p.highlights.length > 0 && (
            <section className="drawer__block">
              <h3 className="mono">{dr.highlights}</h3>
              <ul className="drawer__highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="drawer__block drawer__block--built">
            <h3 className="mono">{dr.built}</h3>
            <ul className="drawer__built">
              {p.built.map((b, i) => (
                <li key={b}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {b}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {brand.gallery.length > 0 && (
          <div className="wrap drawer__gallery">
            {brand.gallery.map((g, i) => (
              <div key={i} className={`drawer__g drawer__g--${(i % 3) + 1}`}>
                <ArtSlot art={g} label={false} />
              </div>
            ))}
          </div>
        )}

        <div className="wrap drawer__foot">
          <button className="drawer__link" onClick={toChapter}>
            {dr.chapter} <ArrowRight aria-hidden="true" />
          </button>
          <a className="drawer__next" href={`#work/${next.slug}`}>
            <span className="mono">{dr.next}</span>
            <span className="drawer__next-name">
              {next.name} <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="wrap drawer__cta">
          <p>{dr.foot}</p>
          <a
            className="btn btn--ink"
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onClose()
              window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 60)
            }}
          >
            {dr.cta} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
