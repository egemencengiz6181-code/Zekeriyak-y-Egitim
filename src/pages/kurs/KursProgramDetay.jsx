import { NavLink, useParams } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, CheckList, Btn, CTA } from '../../components/ui.jsx'
import NotFound from '../NotFound.jsx'
import { KURS_PROGRAMS, getProgram } from '../../data/kurs.js'
import { KURS_ABOUT } from '../../data/kurs.js'

function ProgramNav({ current }) {
  return (
    <div className="shell">
      <nav className="subnav" aria-label="Programlar">
        {KURS_PROGRAMS.map((p) => (
          <NavLink
            key={p.slug}
            to={`/kurs/programlar/${p.slug}`}
            className={p.slug === current ? 'is-active' : ''}
          >
            {p.title}
          </NavLink>
        ))}
        <NavLink to="/kurs/rehberlik">Rehberlik</NavLink>
      </nav>
    </div>
  )
}

export default function KursProgramDetay() {
  const { slug } = useParams()
  const p = getProgram(slug)
  if (!p) return <NotFound />

  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'Programlar', to: '/kurs/programlar' },
          { label: p.title },
        ]}
        title={p.title}
        lede={p.short}
        bg={p.imageSoft}
        aside={
          <span className="levelmark">
            <span className="levelmark__glyph">✓</span>
            {p.group}
          </span>
        }
      />
      <ProgramNav current={p.slug} />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text split--top">
            <div className="stack">
              <p className="overline">{p.title} Hakkında</p>
              <h2>{p.motto}</h2>
              {p.about.map((t, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {t}
                </p>
              ))}
              <div style={{ marginTop: '0.8rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Btn to="/kurs/iletisim" variant="solid">
                  Bilgi Al
                </Btn>
                <Btn to="/kurs/programlar" variant="ghost">
                  Tüm Programlar
                </Btn>
              </div>
            </div>
            <div className="stack">
              <Reveal className="figure figure--wide">
                <img src={p.image} alt={p.title} loading="lazy" />
              </Reveal>
              <Reveal className="panel" delay={110}>
                <p className="overline">Kapsam</p>
                <CheckList items={p.scope} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <div className="specs">
            {[
              { label: 'Ders Yoğunluğu', value: p.hours },
              { label: 'Kullanılan Yayın', value: p.publisher },
              { label: 'Kademe', value: p.group },
            ].map((s, i) => (
              <Reveal className="spec" key={s.label} delay={i * 80}>
                <span className="spec__label">{s.label}</span>
                <span className="spec__value">{s.value}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Program Detayı" title={p.detailTitle} />
          <IndexList items={p.details} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead overline="Kanıtlanmış Başarı" title="Neden Zekeriyaköy Fen Bilimleri?" />
          <IndexList items={KURS_ABOUT.why} />
        </div>
      </section>

      <CTA
        overline="Kayıt için müsait"
        title={`${p.title} programı hakkında bilgi alın`}
        text="Ücretsiz ön görüşme ile seviyeni belirleyelim, sana uygun planı birlikte oluşturalım."
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Hemen Başvur
            </Btn>
            <Btn to="/kurs/basarilarimiz" variant="light">
              Başarılarımız
            </Btn>
          </>
        }
      />
    </>
  )
}
