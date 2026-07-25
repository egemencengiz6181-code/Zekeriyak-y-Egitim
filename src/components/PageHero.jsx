import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

/**
 * Sayfa başlığı + breadcrumb.
 * Arka planda kurumun ya da konunun soluk (soft) görseli kullanılır.
 */
export default function PageHero({ crumbs = [], title, lede, bg, aside }) {
  return (
    <section className="pagehero">
      {bg && <img className="pagehero__bg" src={bg} alt="" aria-hidden="true" />}
      <div className="shell pagehero__inner">
        <Reveal as="nav" className="crumbs" aria-label="Sayfa yolu">
          {crumbs.map((c, i) => (
            <span key={c.label} style={{ display: 'inline-flex', gap: '0.55rem' }}>
              {i > 0 && (
                <span className="crumbs__sep" aria-hidden="true">
                  /
                </span>
              )}
              {c.to ? (
                <Link to={c.to}>{c.label}</Link>
              ) : (
                <span className="crumbs__current" aria-current="page">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </Reveal>
        <Reveal delay={90}>
          <h1 className="pagehero__title">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal delay={170}>
            <p className="pagehero__lede">{lede}</p>
          </Reveal>
        )}
        {aside && <Reveal delay={240}>{aside}</Reveal>}
      </div>
    </section>
  )
}
