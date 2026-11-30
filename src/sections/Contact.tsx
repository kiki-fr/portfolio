import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { ArtSlot } from '../components/ArtSlot'
import { Folio } from '../components/Folio'
import { MaskLines } from '../components/Reveal'
import { contactArt } from '../data/art'
import { linkedin, site } from '../data/site'
import { useSheet } from '../hooks/useSheet'
import { useLang } from '../i18n'
import './Contact.css'

/**
 * CONTACT — direct and simple: LinkedIn and email (when set in src/data/site.ts).
 * No form: nothing to connect, nothing that can silently fail.
 */
export function Contact() {
  const { t, lang } = useLang()
  const c = t.contact
  const sectionRef = useRef<HTMLElement>(null)
  const clipPath = useSheet(sectionRef)

  // The headline scales to its longest line, so no language gets cut off.
  const chars = Math.max(`${c.titleA} ${c.titleASerif}`.length, c.titleB.length + 1)

  const channels = [
    site.email && { label: 'Email', note: c.emailNote, href: `mailto:${site.email}`, value: site.email, external: false },
    linkedin && { label: 'LinkedIn', note: c.linkedinNote, href: linkedin, value: site.name, external: true },
  ].filter(Boolean) as { label: string; note: string; href: string; value: string; external: boolean }[]

  return (
    <motion.section ref={sectionRef} style={{ clipPath }} id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact__inner">
        <Folio id="contact" aside={t.common.location} />

        <h2 id="contact-title" className="contact__title" style={{ ['--chars' as string]: chars }}>
          <MaskLines
            lines={[
              <>
                {c.titleA} <span className="serif">{c.titleASerif}</span>
              </>,
              <>
                {c.titleB}
                {lang === 'fr' && '\u202f'}
                <span className="contact__q foil-text">?</span>
              </>,
            ]}
          />
        </h2>

        <div className="contact__grid">
          <div className="contact__intro">
            <div className="contact__swatch marks" aria-hidden="true">
              <ArtSlot art={contactArt} label={false} treatment="foil" decorative />
            </div>
            <p className="contact__lede">{c.lede}</p>
            <div className="contact__topics">
              <p className="mono">{c.forLabel}</p>
              <ul>
                {c.topics.map((topic, i) => (
                  <li key={topic} className={i % 2 ? 'serif' : undefined}>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contact__channels">
            <ul>
              {channels.map((ch, i) => (
                <li key={ch.label}>
                  <a
                    className="contact__channel"
                    href={ch.href}
                    {...(ch.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    data-cursor={t.cursor.talk}
                  >
                    <span className="contact__channel-meta mono">
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <span>{ch.note}</span>
                    </span>
                    <span className="contact__channel-label">
                      {ch.label}
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                    <span className="contact__channel-value">{ch.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="contact__small mono">{c.small}</p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
