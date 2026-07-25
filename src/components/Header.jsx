import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { GROUP, OKUL, KURS } from '../data/site.js'
import { NAV_BY_CONTEXT } from '../data/nav.js'
import { Star, Chevron, Phone } from './icons.jsx'
import { Btn } from './ui.jsx'

function Brandlock({ context }) {
  if (context === 'okul') {
    return (
      <Link className="brandlock" to="/okul" aria-label={`${OKUL.name} — ana sayfa`}>
        <img className="brandlock__logo" src={OKUL.logoDark} alt="" />
        <span className="brandlock__divider" />
        <span className="brandlock__text">
          <span className="brandlock__name">Tarabya Yıldız Koleji</span>
          <span className="brandlock__kicker">Anaokulu · İlkokul · Ortaokul</span>
        </span>
      </Link>
    )
  }
  if (context === 'kurs') {
    return (
      <Link
        className="brandlock brandlock--fen"
        to="/kurs"
        aria-label={`${KURS.name} — ana sayfa`}
      >
        <img className="brandlock__logo" src={KURS.logo} alt="" />
        <span className="brandlock__divider" />
        <span className="brandlock__text">
          <span className="brandlock__name">Zekeriyaköy Nazmi Arıkan</span>
          <span className="brandlock__kicker">LGS & YKS Hazırlık Kursu</span>
        </span>
      </Link>
    )
  }
  return (
    <Link className="brandlock" to="/" aria-label={`${GROUP.name} — ana sayfa`}>
      <span className="monogram">
        <Star />
      </span>
      <span className="brandlock__text">
        <span className="brandlock__name">Zekeriyaköy Eğitim Kurumları</span>
        <span className="brandlock__kicker">Sarıyer · İstanbul</span>
      </span>
    </Link>
  )
}

function MegaPanel({ item, wide }) {
  return (
    <div className={`mega${wide ? ' mega--wide' : ''}`}>
      <div>
        <p className="mega__col-title">{item.label}</p>
        <div className="mega__list">
          {item.children.map((c, i) => (
            <Link className="mega__link" to={c.to} key={c.to}>
              <span className="mega__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="mega__label">{c.label}</span>
              {c.desc && <span className="mega__desc">{c.desc}</span>}
            </Link>
          ))}
        </div>
      </div>
      {wide && (
        <div className="mega__promo">
          <img
            className="mega__promo-img"
            src={item.promo?.image || '/img/stock/kampus-soft.jpg'}
            alt=""
          />
          <div className="stack">
            <p className="overline">{item.promo?.overline || 'Kayıt'}</p>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
              {item.promo?.text || 'Kayıt ve burs süreci hakkında bilgi almak için bize ulaşın.'}
            </p>
          </div>
          <Btn to={item.promo?.to || '/iletisim'} variant="ghost" size="sm">
            {item.promo?.cta || 'Bilgi Al'}
          </Btn>
        </div>
      )}
    </div>
  )
}

export default function Header({ context = 'grup', inst }) {
  const nav = NAV_BY_CONTEXT[context]
  const location = useLocation()
  const [openIdx, setOpenIdx] = useState(-1)
  const [drawer, setDrawer] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(-1)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    setOpenIdx(-1)
    setDrawer(false)
    setDrawerOpen(-1)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const phone = inst?.phone || OKUL.phone
  const phoneHref = inst?.phoneHref || OKUL.phoneHref

  return (
    <>
      {/* Üst şerit — kurum geçişi ve hızlı iletişim */}
      <div className="topbar">
        <div className="shell-wide topbar__inner">
          <div className="topbar__group">
            <Link className="topbar__mark" to="/">
              <Star className="topbar__star" />
              Zekeriyaköy Eğitim Kurumları
            </Link>
            <span className="topbar__hide">{GROUP.region}</span>
          </div>
          <div className="topbar__group">
            <a href={phoneHref} className="topbar__hide">
              {phone}
            </a>
            <nav className="switcher" aria-label="Kurum seçimi">
              <NavLink to="/okul" className={context === 'okul' ? 'is-active' : ''}>
                Okul
              </NavLink>
              <NavLink to="/kurs" className={context === 'kurs' ? 'is-active' : ''}>
                Kurs
              </NavLink>
            </nav>
          </div>
        </div>
      </div>

      <header className={`masthead${stuck ? ' is-stuck' : ''}`}>
        <div className="shell-wide masthead__inner">
          <Brandlock context={context} />

          <nav className="mainnav" aria-label="Ana menü">
            {nav.map((item, i) =>
              item.children ? (
                <div
                  className={`mainnav__item${openIdx === i ? ' is-open' : ''}`}
                  key={item.label}
                  onMouseEnter={() => setOpenIdx(i)}
                  onMouseLeave={() => setOpenIdx(-1)}
                >
                  <button
                    type="button"
                    className="mainnav__link"
                    aria-expanded={openIdx === i}
                    onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                  >
                    {item.label}
                    <Chevron className="mainnav__caret" />
                  </button>
                  <MegaPanel item={item} wide={item.children.length > 5} />
                </div>
              ) : (
                <div className="mainnav__item" key={item.label}>
                  <NavLink
                    end={item.to === '/' || item.to === '/okul' || item.to === '/kurs'}
                    to={item.to}
                    className={({ isActive }) =>
                      `mainnav__link${isActive ? ' is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </div>
              ),
            )}
          </nav>

          <div className="masthead__actions">
            <a
              href={phoneHref}
              className="linkarrow"
              style={{ borderBottom: 0, gap: '0.45rem' }}
            >
              <Phone style={{ width: 14, height: 14 }} />
              {phone}
            </a>
            <Btn
              to={
                context === 'kurs'
                  ? '/kurs/iletisim'
                  : context === 'okul'
                    ? '/okul/kayit-burs'
                    : '/iletisim'
              }
              variant="solid"
              size="sm"
            >
              {context === 'kurs' ? 'Randevu Al' : context === 'okul' ? 'Kayıt & Burs' : 'Bize Ulaşın'}
            </Btn>
          </div>

          <button
            type="button"
            className={`burger${drawer ? ' is-open' : ''}`}
            aria-label="Menü"
            aria-expanded={drawer}
            onClick={() => setDrawer((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobil çekmece */}
      <div className={`drawer${drawer ? ' is-open' : ''}`}>
        <div className="drawer__head">
          <Brandlock context={context} />
          <button
            type="button"
            className="burger is-open"
            aria-label="Menüyü kapat"
            onClick={() => setDrawer(false)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {nav.map((item, i) =>
          item.children ? (
            <div className="drawer__group" key={item.label}>
              <button
                type="button"
                className="drawer__toggle"
                aria-expanded={drawerOpen === i}
                onClick={() => setDrawerOpen(drawerOpen === i ? -1 : i)}
              >
                {item.label}
                <Chevron className="mainnav__caret" />
              </button>
              {drawerOpen === i && (
                <div className="drawer__panel">
                  {item.children.map((c) => (
                    <NavLink
                      to={c.to}
                      key={c.to}
                      className={({ isActive }) => (isActive ? 'is-active' : '')}
                    >
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="drawer__group" key={item.label}>
              <NavLink
                to={item.to}
                end={item.to === '/' || item.to === '/okul' || item.to === '/kurs'}
                className="drawer__toggle"
                style={{ display: 'block' }}
              >
                {item.label}
              </NavLink>
            </div>
          ),
        )}

        <div className="drawer__foot">
          <a href={phoneHref}>{phone}</a>
          <a href={`mailto:${inst?.email || GROUP.email}`}>{inst?.email || GROUP.email}</a>
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.6rem' }}>
            <Btn to="/okul" variant="ghost" size="sm">
              Okul
            </Btn>
            <Btn to="/kurs" variant="ghost" size="sm">
              Kurs
            </Btn>
          </div>
        </div>
      </div>
    </>
  )
}
