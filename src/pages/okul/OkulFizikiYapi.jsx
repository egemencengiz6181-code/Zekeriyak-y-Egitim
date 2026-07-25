import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, CheckList, Btn, CTA, Stats } from '../../components/ui.jsx'
import { OKUL_FACILITY } from '../../data/okul.js'

export default function OkulFizikiYapi() {
  const d = OKUL_FACILITY
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kurumsal', to: '/okul/hakkimizda' },
          { label: 'Fiziki Yapı' },
        ]}
        title="Fiziki Yapımız"
        lede={d.lede}
        bg="/img/stock/derslik-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Mimari Yaklaşım</p>
              <h2>Her detay, konfor ve motivasyon için</h2>
              {d.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/okul-bina.jpg" alt="Okul binası" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>15+</strong>
                <span>Yıl Deneyim</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Alanlar */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Alanlarımız"
            title="Akademik, sportif ve sanatsal gelişimi destekleyen mekânlar"
          />
          <div className="grid" style={{ gap: 'clamp(2.5rem,6vw,5rem)' }}>
            {d.spaces.map((s, i) => (
              <div
                className={`split split--wide-img${i % 2 === 1 ? ' split--reverse' : ''}`}
                key={s.title}
              >
                <div className="stack">
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <Reveal className="figure figure--wide" delay={80}>
                  <img src={s.image} alt={s.title} loading="lazy" />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listeler */}
      <section className="section">
        <div className="shell">
          <div className="split">
            <div className="stack">
              <p className="overline">Ana Bina İçinde</p>
              <h3>Derslik ve atölyeler</h3>
              <CheckList items={d.inBuilding} />
            </div>
            <div className="stack">
              <p className="overline">Kampüs İçinde</p>
              <h3>Spor ve açık alanlar</h3>
              <CheckList items={d.inCampus} bare />
              <Reveal className="figure figure--wide" delay={120} style={{ marginTop: '1.5rem' }}>
                <img src="/img/stock/kampus.jpg" alt="Kampüs" loading="lazy" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={4}
            items={[
              { value: '12', label: 'Atölye & Özel Alan' },
              { value: '1', label: 'Yarı Olimpik Havuz' },
              { value: '1', label: 'Kapalı Spor Salonu' },
              { value: '1', label: 'Revir & Hemşire' },
            ]}
          />
        </div>
      </section>

      <CTA
        overline="Ziyaret"
        title="Kampüsümüzü yerinde inceleyin"
        bg="/img/okul-bina.jpg"
        actions={
          <>
            <Btn to="/okul/iletisim" variant="accent">
              Randevu Al
            </Btn>
            <Btn to="/okul/kampus-olanaklari" variant="light">
              Kampüs Olanakları
            </Btn>
          </>
        }
      />
    </>
  )
}
