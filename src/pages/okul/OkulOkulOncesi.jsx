import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, Accordion, CheckList, Btn, CTA, Stats } from '../../components/ui.jsx'
import LevelNav from './LevelNav.jsx'
import { OKUL_PRESCHOOL } from '../../data/okul.js'

export default function OkulOkulOncesi() {
  const d = OKUL_PRESCHOOL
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
        bg="/img/stock/okul-oncesi-soft.jpg"
        aside={
          <span className="levelmark">
            <span className="levelmark__glyph">{d.glyph}</span>
            Anaokulu · 3 – 6 Yaş
          </span>
        }
      />
      <LevelNav />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Anaokulu Eğitim Programımız</p>
              <h2>Zengin öğrenme deneyimleriyle bütünsel gelişim</h2>
              {d.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/okul-oncesi.jpg" alt="Anaokulu etkinliği" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>08.30</strong>
                <span>Gün Başlangıcı</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Yaklaşımımız"
            title="Çocuğu bir birey olarak kabul eden bir model"
            aside={<CheckList items={d.principles} />}
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Yaşam Atölyelerimiz"
            title="Sekiz atölye, çok yönlü gelişim"
            lede="Öğrencilerimizin ilgi ve yeteneklerini çok yönlü geliştirmek adına zengin atölye seçenekleri sunuyoruz."
          />
          <div className="cards cards--4">
            {d.workshops.map((w, i) => (
              <Reveal className="card" key={w} delay={i * 55}>
                <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="card__title">{w}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={3}
            items={[
              { value: '08.30–16.00', label: 'Eğitim Saatleri' },
              { value: '%50', label: 'Günlük İngilizce Etkinlik' },
              { value: '2+1', label: 'Ara ve Ana Öğün' },
            ]}
          />
          <Reveal className="panel" style={{ marginTop: '2rem' }}>
            <p className="overline">Yemek Hizmeti</p>
            <p>{d.meals}</p>
          </Reveal>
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
        title="Anaokulu kontenjanlarımız hakkında bilgi alın"
        bg="/img/stock/okul-oncesi-b.jpg"
        actions={
          <>
            <Btn to="/okul/kayit-burs" variant="accent">
              Kayıt & Burs
            </Btn>
            <Btn to="/okul/iletisim" variant="light">
              İletişim
            </Btn>
          </>
        }
      />
    </>
  )
}
