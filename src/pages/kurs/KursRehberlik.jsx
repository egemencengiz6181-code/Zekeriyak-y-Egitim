import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, CheckList, Btn, CTA } from '../../components/ui.jsx'
import { KURS_GUIDANCE } from '../../data/kurs.js'

export default function KursRehberlik() {
  const d = KURS_GUIDANCE
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'Rehberlik' },
        ]}
        title={`${d.title[0]} ${d.title[1]}`}
        lede={d.lede}
        bg="/img/stock/dijital-ogrenme-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Program Öne Çıkanlar</p>
              <h2>Seviye Belirleme Sınavı’ndan mezuniyete kadar</h2>
              <CheckList items={d.highlights} />
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Btn to="/kurs/iletisim" variant="solid">
                  Görüşme Talep Et
                </Btn>
                <Btn to="/kurs/programlar" variant="ghost">
                  Programlar
                </Btn>
              </div>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/dijital-ogrenme.jpg" alt="Dijital analiz" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>7</strong>
                <span>Hizmet Başlığı</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Hizmet Başlıkları"
            title="Tüm hizmetlerimiz"
            lede="Rehberlik birimimiz akademik, psikolojik ve süreç yönetimini tek bir çatı altında yürütür."
          />
          <div className="indexlist">
            {d.services.map((s, i) => (
              <Reveal className="indexlist__row" key={s.num} delay={i * 60}>
                <span className="indexlist__num">{s.num}</span>
                <h3 className="indexlist__title">{s.title}</h3>
                <div>
                  <p className="indexlist__text">{s.text}</p>
                  <div className="tile__meta" style={{ marginTop: '0.85rem' }}>
                    {s.tags.map((t) => (
                      <span className="chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        overline="Rehberlik"
        title="Öğrencinize özel bir yol haritası oluşturalım"
        text="Seviye Belirleme Sınavı ve tanışma görüşmesi için bize ulaşın."
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Görüşme Talep Et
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
