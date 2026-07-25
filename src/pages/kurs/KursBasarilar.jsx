import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, Marquee, Stats, Btn, CTA, Quote } from '../../components/ui.jsx'
import { KURS_SCORES, KURS_SCHOOLS, KURS_CLAIMS, KURS_STATS } from '../../data/kurs.js'

export default function KursBasarilar() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'Başarılarımız' },
        ]}
        title="Başarı Hikâyeleri"
        lede="Öğrencilerimizin gerçek başarıları ilham veriyor."
        bg="/img/stock/isbirligi-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <SectionHead overline="LGS & YKS" title="Öne çıkan sonuçlarımız" />
          <div className="scores">
            {KURS_SCORES.map((s, i) => (
              <Reveal className="score" key={s.name} delay={i * 60}>
                <span className="score__tag">{s.tag}</span>
                <span className="score__value">{s.value}</span>
                <span className="score__name">{s.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={KURS_SCHOOLS} />

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Yerleştiğimiz Kurumlar"
            title="Zekeriyaköy’den Türkiye’nin en iyi okullarına"
            lede="Öğrencilerimiz yıllar içinde Türkiye’nin en seçkin lise ve üniversitelerine yerleşti."
          />
          <div className="cards cards--4">
            {KURS_SCHOOLS.map((s, i) => (
              <Reveal className="card" key={s} delay={i * 45}>
                <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="card__title" style={{ fontSize: 'var(--step-0)' }}>
                  {s}
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats items={KURS_STATS} cols={4} />
        </div>
      </section>

      <Marquee items={KURS_CLAIMS} reverse />

      <section className="section section--ink">
        <div className="shell">
          <Quote
            text="Zekeriyaköy’den Türkiye’nin en iyi okullarına."
            by="Zekeriyaköy Nazmi Arıkan Fen Bilimleri"
          />
        </div>
      </section>

      <CTA
        overline="Sıradaki sen ol"
        title="Hedefini birlikte belirleyelim"
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Ücretsiz Ön Görüşme
            </Btn>
            <Btn to="/kurs/programlar" variant="light">
              Programlar
            </Btn>
          </>
        }
      />
    </>
  )
}
