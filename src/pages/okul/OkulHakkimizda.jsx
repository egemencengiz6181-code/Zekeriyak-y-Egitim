import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, KeyList, Quote, Btn, Stats } from '../../components/ui.jsx'
import { OKUL_ABOUT } from '../../data/okul.js'

export default function OkulHakkimizda() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Hakkımızda' },
        ]}
        title="Hakkımızda"
        lede="Her öğrencinin kendi yıldızını keşfedeceği bir öğrenme yolculuğu."
        bg="/img/okul-bina-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">15+ Yıl Deneyim</p>
              <h2>Yenilikçi, kapsayıcı ve öğrenci odaklı bir eğitim tasarımı</h2>
              <p className="lede">{OKUL_ABOUT.intro}</p>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/sinif-ders.jpg" alt="Ders ortamı" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>15+</strong>
                <span>Yıl Deneyim</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {OKUL_ABOUT.blocks.map((b, i) => (
        <section className={`section${i % 2 === 0 ? ' section--alt' : ''}`} key={b.title}>
          <div className="shell">
            <SectionHead overline={`0${i + 1}`} title={b.title} />
            <KeyList items={b.items} />
          </div>
        </section>
      ))}

      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={4}
            items={[
              { value: '18', label: 'Maks. Sınıf Mevcudu' },
              { value: '3', label: 'Kademe' },
              { value: '6', label: 'Yıllık Tarama Sınavı' },
              { value: '3', label: 'Ebeveyn Atölyesi / Yıl' },
            ]}
          />
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <Quote text={OKUL_ABOUT.closing} by="Tarabya Yıldız Koleji" />
          <div style={{ marginTop: '2rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Btn to="/okul/akademik" variant="light">
              Akademik Yapı
            </Btn>
            <Btn to="/okul/kampus-olanaklari" variant="light">
              Kampüs Olanakları
            </Btn>
          </div>
        </div>
      </section>
    </>
  )
}
