import { ArrowUp } from 'lucide-react'
import { nav, site } from '../data/site'
import { useT } from '../i18n'
import './Footer.css'

export function Footer() {
  const t = useT()
  const socials = site.socials.filter((s) => s.href)
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <p className="mono footer__k">{t.footer.index}</p>
          <ul>
            {nav.map((n, i) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>
                  <span className="footer__num mono">{String(i + 1).padStart(2, '0')}</span>
                  {t.nav[n.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono footer__k">{t.footer.expertise}</p>
          <ul>
            {t.common.expertise.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono footer__k">{t.footer.elsewhere}</p>
          <ul>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__top">
          <a href="#index" className="btn btn--line">
            {t.footer.back} <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="footer__word" aria-hidden="true">
        <span>Karen</span> <span className="serif">Iredy</span>
      </p>

      <div className="wrap footer__legal mono">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{t.common.role}</span>
        <span>{t.common.location}</span>
      </div>
    </footer>
  )
}
