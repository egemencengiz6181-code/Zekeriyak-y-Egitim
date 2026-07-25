import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, Stats, Quote, Btn, CTA } from '../../components/ui.jsx'
import { KURS_ABOUT, KURS_STATS } from '../../data/kurs.js'
import { KURS } from '../../data/site.js'

export default function KursHakkimizda() {
  const d = KURS_ABOUT
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'Hakkımızda' },
        ]}
        title={d.title}
        lede="1995 yılından bu yana Sarıyer’de binlerce öğrenciyi hedef okuluna ulaştırdık."
        bg="/img/kurs-bina-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">{d.eyebrow}</p>
              <h2>{d.founded.title}</h2>
              <p className="lede">{d.founded.text}</p>
              <p>
                Kurumumuz; küçük grup dersleri, bireysel öğrenci takibi ve düzenli Türkiye geneli
                denemelerle sınav hazırlığını sistematik bir sürece dönüştürür. Baykuş Kütüphanesi
                ile öğrencilerimiz ders dışı zamanlarını da verimli kullanır.
              </p>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/kurs-bina.jpg" alt="Zekeriyaköy Fen Bilimleri binası" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>1995</strong>
                <span>Kuruluş</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Yol Haritamız" title="Vizyon & Misyon" />
          <IndexList items={d.visionMission} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="person">
            <Reveal className="person__initials">{d.founder.initials}</Reveal>
            <div className="stack">
              <p className="overline">{d.founder.role}</p>
              <h2 style={{ fontSize: 'var(--step-2)' }}>{d.founder.name}</h2>
              <Quote text={d.founder.quote} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Kanıtlanmış Başarı" title="Neden Zekeriyaköy Fen Bilimleri?" />
          <IndexList items={d.why} />
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats items={KURS_STATS} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Konum</p>
              <h2 style={{ fontSize: 'var(--step-3)' }}>Zekeriyaköy’ün merkezinde</h2>
              <p className="lede">{KURS.address}</p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
                <Btn to="/kurs/iletisim" variant="ghost">
                  İletişim & Konum
                </Btn>
                <Btn to="/kurs/programlar" variant="ghost">
                  Programlar
                </Btn>
              </div>
            </div>
            <Reveal className="figure figure--wide" delay={120}>
              <img src="/img/stock/kampus.jpg" alt="Kampüs" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        overline="Kayıt için müsait"
        title="Ücretsiz ön görüşme ile hedefini belirle"
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Hemen Başvur
            </Btn>
            <Btn to="/kurs/rehberlik" variant="light">
              Rehberlik Hizmetleri
            </Btn>
          </>
        }
      />
    </>
  )
}
