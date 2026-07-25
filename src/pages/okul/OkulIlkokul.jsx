import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, Accordion, Btn, CTA, Stats } from '../../components/ui.jsx'
import LevelNav from './LevelNav.jsx'
import { OKUL_PRIMARY } from '../../data/okul.js'

export default function OkulIlkokul() {
  const d = OKUL_PRIMARY
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Akademik', to: '/okul/akademik' },
          { label: d.title },
        ]}
        title={d.title}
        lede={d.lede}
        bg="/img/stock/ilkokul-soft.jpg"
        aside={
          <span className="levelmark">
            <span className="levelmark__glyph">{d.glyph}</span>
            1 – 4. Sınıf
          </span>
        }
      />
      <LevelNav />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">İlkokul Programımız</p>
              <h2>Bilgi değil, keşfetme ve üretme tutkusu</h2>
              {d.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/ilkokul.jpg" alt="İlkokul sınıfı" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>18</strong>
                <span>Maks. Sınıf Mevcudu</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Program" title="İlkokul programının beş yapı taşı" />
          <IndexList items={d.program} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
            <Reveal className="panel">
              <p className="overline">Ders Yelpazesi</p>
              <h3 style={{ fontSize: 'var(--step-1)' }}>Temel derslerin ötesinde</h3>
              <p>{d.courses}</p>
            </Reveal>
            <Reveal className="panel panel--outline" delay={100}>
              <p className="overline">Akademik Takip</p>
              <h3 style={{ fontSize: 'var(--step-1)' }}>Altı tarama sınavı</h3>
              <p>{d.tracking}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={3}
            items={[
              { value: '18', label: 'Maks. Sınıf Mevcudu' },
              { value: 'Günlük', label: 'İngilizce Ders' },
              { value: '6', label: '4. Sınıf Tarama Sınavı' },
            ]}
          />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Sık Sorulan Sorular" title="Velilerimizin merak ettikleri" />
          <Accordion items={d.faq} defaultOpen={0} />
        </div>
      </section>

      <CTA
        overline="Kayıt"
        title="İlkokul kayıt sürecini birlikte planlayalım"
        bg="/img/stock/kitaplar.jpg"
        actions={
          <>
            <Btn to="/okul/kayit-burs" variant="accent">
              Kayıt & Burs
            </Btn>
            <Btn to="/okul/ortaokul" variant="light">
              Ortaokul Programı
            </Btn>
          </>
        }
      />
    </>
  )
}
