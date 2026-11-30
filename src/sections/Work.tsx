import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArtSlot } from '../components/ArtSlot'
import { Folio } from '../components/Folio'
import { MaskLines } from '../components/Reveal'
import { brandBySlug, formatPeriod, workOrder, type Brand } from '../data/projects'
import { useDesktop } from '../hooks/useMediaQuery'
import { useLang } from '../i18n'
import { longestWord } from '../lib/text'
import { ProjectDrawer } from './ProjectDrawer'
import './Work.css'

const ordered = workOrder.map((slug) => brandBySlug(slug)!)

/** Parallax drift per tile (desktop only): the composition breathes as you scroll. */
const drift: Record<Brand['tile'], [string, string]> = {
  xl: ['0%', '0%'],
  tall: ['14%', '-10%'],
  sq: ['6%', '-6%'],
  sm: ['22%', '-18%'],
  wide: ['4%', '-4%'],
}

function Tile({ brand, index }: { brand: Brand; index: number }) {
  const { t, lang } = useLang()
  const p = t.projects[brand.slug]
  const ref = useRef<HTMLLIElement>(null)
  const desktop = useDesktop()
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], drift[brand.tile])

  return (
    <motion.li
      ref={ref}
      className={`wtile wtile--${brand.tile}`}
      style={desktop && !reduced ? { y } : undefined}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9 }}
    >
      <a className="wtile__link" href={`#work/${brand.slug}`} data-cursor={t.cursor.open} aria-label={`${brand.name} — ${t.work.open}`}>
        <span className="wtile__media marks">
          {/* the image is laid down like a sheet: revealed top to bottom */}
          <motion.span
            className="wtile__clip"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.05 }}
          >
            <ArtSlot art={brand.cover} label={false} treatment={index % 2 ? 'scan' : 'none'} />
          </motion.span>
          <span className="wtile__no tag" aria-hidden="true">
            <b>{formatPeriod(brand, lang, t.common.present)}</b>
            {t.career.chapter} {brand.chapter}
          </span>
          <span className="wtile__glitch" aria-hidden="true" />
        </span>
        <span className="wtile__text">
          <span className="wtile__cat mono">{p.category}</span>
          <span className="wtile__name glitch glitch--hover" data-text={brand.name}>
            {brand.name}
          </span>
          <span className="wtile__role serif">{p.role}</span>
          <span className="wtile__short">{p.short}</span>
          <span className="wtile__open mono">
            {t.work.open} <ArrowUpRight aria-hidden="true" />
          </span>
        </span>
      </a>
    </motion.li>
  )
}

export function Work() {
  const { t } = useLang()
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  // The project view is a real link: #work/<slug> opens it, back closes it.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#work\/(.+)$/)
      setOpenSlug(m && brandBySlug(m[1]) ? m[1] : null)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const close = useCallback(() => {
    setOpenSlug(null)
    history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  const open = openSlug ? brandBySlug(openSlug) : undefined

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <Folio id="work" aside={`${ordered.length} ${t.work.count}`} />

        <div className="work__head">
          <h2 id="work-title" className="work__title" style={{ ['--chars' as string]: longestWord(t.work.titleA) }}>
            <MaskLines lines={[t.work.titleA, <span className="serif">{t.work.titleB}</span>]} />
          </h2>
          <p className="work__note">{t.work.note}</p>
        </div>

        <ol className="work__grid">
          {ordered.map((b, i) => (
            <Tile key={b.slug} brand={b} index={i} />
          ))}
        </ol>
      </div>

      <AnimatePresence>{open && <ProjectDrawer brand={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
