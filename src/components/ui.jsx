import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { Arrow } from './icons.jsx'

/* ---------- Düğmeler ---------- */

export function Btn({ to, href, variant = 'solid', size, children, ...rest }) {
  const cls = `btn btn--${variant}${size === 'sm' ? ' btn--sm' : ''}`
  const inner = (
    <>
      {children}
      <Arrow className="btn__arrow" />
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    )
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  )
}

export function LinkArrow({ to, href, children }) {
  const inner = (
    <>
      {children}
      <Arrow />
    </>
  )
  return href ? (
    <a className="linkarrow" href={href}>
      {inner}
    </a>
  ) : (
    <Link className="linkarrow" to={to}>
      {inner}
    </Link>
  )
}

/* ---------- Bölüm başlığı ---------- */

export function SectionHead({ overline, title, lede, align, aside, children }) {
  return (
    <div
      className={`secthead${aside ? ' secthead--split' : ''}${
        align === 'center' ? ' secthead--center' : ''
      }`}
    >
      <div className="stack">
        {overline && <p className="overline">{overline}</p>}
        {title && <h2>{title}</h2>}
        {lede && !aside && <p className="lede">{lede}</p>}
        {children}
      </div>
      {aside && <div className="stack">{aside}</div>}
    </div>
  )
}

/* ---------- Kart ızgarası ---------- */

export function Cards({ cols = 3, items }) {
  return (
    <div className={`cards cards--${cols}`}>
      {items.map((it, i) => (
        <Reveal className="card" key={it.title} delay={i * 70}>
          {it.num && <span className="card__num">{it.num}</span>}
          <h3 className="card__title">{it.title}</h3>
          <p className="card__text">{it.text}</p>
          {it.tags && (
            <div className="tile__meta">
              {it.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          )}
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Numaralı liste ---------- */

export function IndexList({ items }) {
  return (
    <div className="indexlist">
      {items.map((it, i) => (
        <Reveal className="indexlist__row" key={it.title} delay={i * 55}>
          <span className="indexlist__num">{it.num || String(i + 1).padStart(2, '0')}</span>
          <h3 className="indexlist__title">{it.title}</h3>
          <p className="indexlist__text">{it.text}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Anahtar/değer listesi ---------- */

export function KeyList({ items }) {
  return (
    <div className="indexlist">
      {items.map((it, i) => (
        <Reveal className="indexlist__row" key={it.k} delay={i * 55}>
          <span className="indexlist__num">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="indexlist__title">{it.k}</h3>
          <p className="indexlist__text">{it.v}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- İstatistikler ---------- */

export function Stats({ items, cols = 4 }) {
  return (
    <div className={`stats stats--${cols}`}>
      {items.map((s, i) => (
        <Reveal className="stat" key={s.label} delay={i * 70}>
          <span className="stat__value">{s.value}</span>
          <span className="stat__label">{s.label}</span>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Akordeon ---------- */

export function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen)
  const uid = useId()
  return (
    <div className="accordion">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div className={`acc${isOpen ? ' is-open' : ''}`} key={it.q}>
            <button
              type="button"
              className="acc__btn"
              aria-expanded={isOpen}
              aria-controls={`${uid}-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>{it.q}</span>
              <span className="acc__sign" aria-hidden="true" />
            </button>
            <div className="acc__panel" id={`${uid}-${i}`} role="region">
              <div className="acc__inner">
                <div className="acc__content">
                  {(Array.isArray(it.a) ? it.a : [it.a]).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Kontrol listesi ---------- */

export function CheckList({ items, bare }) {
  return (
    <ul className={`checklist${bare ? ' checklist--bare' : ''}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

/* ---------- Alıntı ---------- */

export function Quote({ text, by }) {
  return (
    <blockquote className="quote">
      <span className="quote__mark" aria-hidden="true">
        “
      </span>
      <p className="quote__text">{text}</p>
      {by && <cite className="quote__by">{by}</cite>}
    </blockquote>
  )
}

/* ---------- Marquee ---------- */

export function Marquee({ items, reverse }) {
  const doubled = [...items, ...items]
  return (
    <div className={`marquee${reverse ? ' marquee--rev' : ''}`}>
      <div className="marquee__track">
        {doubled.map((t, i) => (
          <span className="marquee__item" key={`${t}-${i}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- CTA şeridi ---------- */

export function CTA({ overline, title, text, bg, actions }) {
  return (
    <section className="cta">
      {bg && <img className="cta__bg" src={bg} alt="" aria-hidden="true" />}
      <div className="shell cta__inner">
        <div className="stack">
          {overline && <p className="overline">{overline}</p>}
          <h2>{title}</h2>
          {text && <p style={{ maxWidth: '54ch' }}>{text}</p>}
        </div>
        <div className="cta__actions">{actions}</div>
      </div>
    </section>
  )
}

/* ---------- Görsel ---------- */

export function Figure({ src, alt, variant = '', badge, frame }) {
  return (
    <Reveal className={`figure ${variant}${frame ? ' figure__frame' : ''}`}>
      <img src={src} alt={alt} loading="lazy" />
      {badge && (
        <div className={`figure__badge figure__badge--${badge.pos || 'br'}`}>
          <strong>{badge.value}</strong>
          <span>{badge.label}</span>
        </div>
      )}
    </Reveal>
  )
}
